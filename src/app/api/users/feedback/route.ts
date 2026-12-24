import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connect } from "@/dbConfig/dbConfig";
import Feedback from "@/models/feedbackModel";
import User from "@/models/userModel";

// Ensure MongoDB connection
connect();

// GET: Fetch all feedbacks (public - visible to everyone)
export async function GET(request: NextRequest) {
  try {
    const feedbacks = await Feedback.find()
      .sort({ createdAt: -1 }) // Newest feedback first
      .select("username message createdAt")
      .lean();

    // Check if the current visitor is authenticated so the frontend knows whether to blur the form
    const token = request.cookies.get("token")?.value || "";
    let isAuthenticated = false;

    if (token) {
      try {
        jwt.verify(token, process.env.TOKEN_SECRET!);
        isAuthenticated = true;
      } catch {
        isAuthenticated = false;
      }
    }

    return NextResponse.json({
      success: true,
      isAuthenticated,
      feedbacks,
    });
  } catch (error: any) {
    console.error("Error fetching feedback:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch feedback" },
      { status: 500 }
    );
  }
}

// POST: Submit new feedback (protected - authenticated users only)
export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Please log in or sign up to submit feedback." },
        { status: 401 }
      );
    }

    // Verify JWT token
    let decodedToken: any;
    try {
      decodedToken = jwt.verify(token, process.env.TOKEN_SECRET!);
    } catch {
      return NextResponse.json(
        { error: "Invalid or expired session. Please log in again." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const message = body?.message?.trim();

    if (!message) {
      return NextResponse.json(
        { error: "Feedback message cannot be empty." },
        { status: 400 }
      );
    }

    // Look up the user to attach their real username
    const user = await User.findById(decodedToken.id).select("username");
    if (!user) {
      return NextResponse.json(
        { error: "User account not found." },
        { status: 404 }
      );
    }

    const newFeedback = new Feedback({
      user: user._id,
      username: user.username,
      message,
    });

    const savedFeedback = await newFeedback.save();

    return NextResponse.json(
      {
        success: true,
        message: "Feedback submitted successfully!",
        feedback: {
          _id: savedFeedback._id,
          username: savedFeedback.username,
          message: savedFeedback.message,
          createdAt: savedFeedback.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to submit feedback" },
      { status: 500 }
    );
  }
}