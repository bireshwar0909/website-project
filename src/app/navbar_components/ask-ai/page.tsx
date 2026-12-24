"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import Navbar from "@/helping_components/NavBar";

const MAX_QUESTIONS = 9;

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function AskAIPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hi! Ask me anything about Bireshwar — his skills, projects, certifications, or how to get in touch with him.`,
    },
  ]);
  const [questionsUsed, setQuestionsUsed] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isThinking, setIsThinking] = useState(false);

  // Fetch auth status & current guest count from the server
  useEffect(() => {
    const loadUsage = async () => {
      try {
        const res = await axios.get("/api/helpers/ask-ai", {
          headers: { "Cache-Control": "no-store" },
        });
        setIsAuthenticated(Boolean(res.data.isAuthenticated));
        setQuestionsUsed(res.data.questionsUsed ?? 0);
      } catch {
        setIsAuthenticated(false);
        setQuestionsUsed(0);
      }
    };

    loadUsage();
  }, []);

  const remaining = Math.max(0, MAX_QUESTIONS - questionsUsed);
  const limitReached = !isAuthenticated && remaining <= 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || limitReached || isThinking) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");
    setIsThinking(true);

    try {
      const res = await axios.post("/api/helpers/ask-ai", {
        question: trimmed,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "assistant",
          content: res.data.answer,
        },
      ]);

      setIsAuthenticated(Boolean(res.data.isAuthenticated));
      setQuestionsUsed(res.data.questionsUsed);
    } catch (err: any) {
      console.error("Ask AI error:", err);

      if (typeof err.response?.data?.isAuthenticated === "boolean") {
        setIsAuthenticated(err.response.data.isAuthenticated);
      }
      if (typeof err.response?.data?.questionsUsed === "number") {
        setQuestionsUsed(err.response.data.questionsUsed);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content:
            err.response?.data?.error ||
            err.message ||
            "Sorry, something went wrong while talking to the AI.",
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-gray-100 px-4 pt-28 pb-16 transition-colors duration-200 dark:bg-zinc-900">
      {/* Shared Floating Navbar */}
      <Navbar />

      {/* Bouncing Background Shapes */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-[12%] left-[8%] h-16 w-16 animate-bounce rounded-full bg-zinc-300/70 dark:bg-zinc-700/50"
          style={{ animationDuration: "3.2s", animationDelay: "0s" }}
        />
        <div
          className="absolute top-[20%] right-[12%] h-12 w-12 animate-bounce rounded-xl bg-gray-300/80 dark:bg-zinc-800/70"
          style={{ animationDuration: "2.8s", animationDelay: "0.4s" }}
        />
        <div
          className="absolute bottom-[18%] left-[15%] h-20 w-20 animate-bounce rounded-2xl bg-zinc-200/90 dark:bg-zinc-800/60"
          style={{ animationDuration: "3.8s", animationDelay: "0.8s" }}
        />
        <div
          className="absolute right-[10%] bottom-[15%] h-14 w-14 animate-bounce rounded-full bg-gray-400/30 dark:bg-zinc-600/40"
          style={{ animationDuration: "3.0s", animationDelay: "1.2s" }}
        />
        <div
          className="absolute top-[55%] left-[6%] h-10 w-10 animate-bounce rounded-lg bg-zinc-300/60 dark:bg-zinc-700/40"
          style={{ animationDuration: "2.5s", animationDelay: "0.2s" }}
        />
        <div
          className="absolute top-[48%] right-[6%] h-24 w-24 animate-bounce rounded-full bg-gray-200/80 dark:bg-zinc-800/50"
          style={{ animationDuration: "4.2s", animationDelay: "0.6s" }}
        />
      </div>

      {/* Main Chat Container */}
      <div className="relative z-10 w-full max-w-2xl space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Ask AI
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            {isAuthenticated ? (
              <>
                You are logged in — ask{" "}
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  unlimited
                </span>{" "}
                questions.
              </>
            ) : (
              <>
                No login needed. You have{" "}
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {remaining}
                </span>{" "}
                of {MAX_QUESTIONS} {remaining === 1 ? "question" : "questions"}{" "}
                left.
              </>
            )}
          </p>
        </div>

        {/* Chat Card */}
        <section className="flex flex-col rounded-2xl border border-gray-200 bg-white/95 shadow-sm backdrop-blur-xs transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-950/95">
          {/* Messages */}
          <div className="chat-scroll flex max-h-105 flex-col gap-3 overflow-y-auto p-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "self-end bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                    : "self-start bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100"
                }`}
              >
                {msg.role === "assistant" ? (
                  <ReactMarkdown
                    components={{
                      p: ({ children }) => (
                        <p className="mb-2 last:mb-0">{children}</p>
                      ),
                      ul: ({ children }) => (
                        <ul className="my-2 list-disc space-y-1 pl-5">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="my-2 list-decimal space-y-1 pl-5">
                          {children}
                        </ol>
                      ),
                      strong: ({ children }) => (
                        <strong className="font-semibold text-zinc-900 dark:text-white">
                          {children}
                        </strong>
                      ),
                      li: ({ children }) => <li>{children}</li>,
                    }}
                  >
                    {msg.content}
                  </ReactMarkdown>
                ) : (
                  msg.content
                )}
              </div>
            ))}

            {isThinking && (
              <div className="self-start rounded-2xl bg-zinc-100 px-4 py-2.5 text-sm text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                Thinking...
              </div>
            )}
          </div>

          {/* Input Field + Always-visible Login / Signup Prompt for Guests */}
          <div className="space-y-3 border-t border-gray-200 p-4 dark:border-zinc-800">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                disabled={limitReached || isThinking}
                placeholder={
                  limitReached
                    ? `Limit reached (${MAX_QUESTIONS}/${MAX_QUESTIONS} used)`
                    : "Ask something about Bireshwar..."
                }
                className="flex-1 rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400 dark:focus:ring-zinc-400/20"
              />
              <button
                type="submit"
                disabled={limitReached || isThinking || !question.trim()}
                className="cursor-pointer rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {limitReached ? "Limit Reached" : "Submit"}
              </button>
            </form>

            {!isAuthenticated && (
              <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
                Want to ask more or unlimited questions? Just{" "}
                <Link
                  href="/auth_components/login"
                  className="font-semibold text-zinc-900 underline underline-offset-4 hover:text-zinc-700 dark:text-zinc-50 dark:hover:text-zinc-300"
                >
                  log in
                </Link>{" "}
                or{" "}
                <Link
                  href="/auth_components/signup"
                  className="font-semibold text-zinc-900 underline underline-offset-4 hover:text-zinc-700 dark:text-zinc-50 dark:hover:text-zinc-300"
                >
                  create an account
                </Link>
                .
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}