import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import jwt from "jsonwebtoken";

// ==========================================
// Variable storing the location of your text file
// (relative to your project root)
// ==========================================
const ABOUT_ME_FILE_PATH = "src/data/about-me.txt";

// Free-tier model on Google AI Studio
const GEMINI_MODEL = "gemini-3.5-flash-lite";

// Maximum number of questions allowed for logged-out users per server run
const MAX_QUESTIONS = 9;

// In-memory counter for logged-out users — resets to 0 on server restart
let questionsUsed = 0;

function checkIsAuthenticated(request: NextRequest): boolean {
  const token = request.cookies.get("token")?.value || "";
  if (!token || !process.env.TOKEN_SECRET) return false;

  try {
    jwt.verify(token, process.env.TOKEN_SECRET);
    return true;
  } catch {
    return false;
  }
}

// GET: Return auth status + current guest usage
export async function GET(request: NextRequest) {
  const isAuthenticated = checkIsAuthenticated(request);

  return NextResponse.json({
    isAuthenticated,
    questionsUsed,
    maxQuestions: MAX_QUESTIONS,
    remaining: isAuthenticated
      ? null
      : Math.max(0, MAX_QUESTIONS - questionsUsed),
  });
}

// POST: Answer a question (unlimited if logged in, max 9 if logged out)
export async function POST(request: NextRequest) {
  try {
    const isAuthenticated = checkIsAuthenticated(request);

    if (!isAuthenticated && questionsUsed >= MAX_QUESTIONS) {
      return NextResponse.json(
        {
          error: `Guest question limit reached (${MAX_QUESTIONS}/${MAX_QUESTIONS} used). Ask unlimited questions by logging in.`,
          isAuthenticated: false,
          questionsUsed,
          maxQuestions: MAX_QUESTIONS,
          remaining: 0,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const question = body?.question?.trim();

    if (!question) {
      return NextResponse.json(
        { error: "Please enter a question." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured in .env.local." },
        { status: 500 }
      );
    }

    // Read your info from the text file
    const fullPath = path.join(process.cwd(), ABOUT_ME_FILE_PATH);
    if (!fs.existsSync(fullPath)) {
      return NextResponse.json(
        { error: `Data file not found at: ${ABOUT_ME_FILE_PATH}` },
        { status: 500 }
      );
    }
    const aboutMeText = fs.readFileSync(fullPath, "utf-8");

    // Call the Gemini REST API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [
              {
                text: `You are a friendly, concise portfolio AI assistant. Answer questions ONLY using the information about the owner provided below. Keep responses brief and natural. Use short sentences or simple bullet points when listing multiple items. If the question asks about something not in the text, politely say you don't have that information. While answering be creative dont just reply with the exact same text from the file but use your creativity to improve it so that it looks natural.\n\n--- ABOUT THE OWNER ---\n${aboutMeText}`,
              },
            ],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: question }],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);
      return NextResponse.json(
        { error: data?.error?.message || "Failed to get a response from AI." },
        { status: response.status }
      );
    }

    const answer =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn't generate an answer.";

    // Only count against the 9-question limit for logged-out users
    if (!isAuthenticated) {
      questionsUsed += 1;
    }

    return NextResponse.json({
      success: true,
      answer,
      isAuthenticated,
      questionsUsed,
      maxQuestions: MAX_QUESTIONS,
      remaining: isAuthenticated
        ? null
        : Math.max(0, MAX_QUESTIONS - questionsUsed),
    });
  } catch (error: any) {
    console.error("POST /api/helpers/ask-ai error:", error);
    return NextResponse.json(
      { error: error.message || "Something went wrong." },
      { status: 500 }
    );
  }
}