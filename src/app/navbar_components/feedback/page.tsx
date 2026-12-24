"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import Navbar from "@/helping_components/NavBar";

interface FeedbackItem {
  _id: string;
  username: string;
  message: string;
  createdAt: string;
}

export default function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch all public feedbacks + auth status on mount
  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const res = await axios.get("/api/users/feedback");
        setFeedbacks(res.data.feedbacks || []);
        setIsAuthenticated(Boolean(res.data.isAuthenticated));
      } catch {
        setError("Could not load feedback right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeedbacks();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post("/api/users/feedback", {
        message: message.trim(),
      });

      // Immediately show the newly submitted feedback at the top
      setFeedbacks((prev) => [res.data.feedback, ...prev]);
      setMessage("");
      setSuccess("Thanks! Your feedback is now visible to everyone.");
    } catch (err: any) {
      setError(
        err.response?.data?.error || "Something went wrong. Please try again."
      );
      if (err.response?.status === 401) {
        setIsAuthenticated(false);
      }
    } finally {
      setSubmitting(false);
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

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-4xl space-y-10">
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Feedback
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            See what others are saying, or sign in to share your thoughts.
          </p>
        </div>

        {/* Floating Feedback Cards (Visible to Everyone) */}
        <section>
          {loading ? (
            <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
              Loading feedback...
            </p>
          ) : feedbacks.length === 0 ? (
            <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-white/80 p-6 text-center text-sm text-zinc-500 shadow-xs backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-400">
              No feedback yet. Be the first to leave one!
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {feedbacks.map((item, idx) => (
                <div
                  key={item._id}
                  className="animate-bounce rounded-2xl border border-gray-200 bg-white/95 p-5 shadow-md backdrop-blur-xs transition-transform hover:scale-[1.02] dark:border-zinc-800 dark:bg-zinc-950/95"
                  style={{
                    animationDuration: `${4.5 + (idx % 3) * 0.8}s`,
                    animationDelay: `${(idx % 4) * 0.35}s`,
                  }}
                >
                  <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                    &ldquo;{item.message}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      @{item.username}
                    </span>
                    <span>
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Feedback Form Card (Active if Logged In, Blurred + Locked if Logged Out) */}
        <section className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-200 bg-white/95 p-8 shadow-sm backdrop-blur-xs transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-950/95">
          {/* The Form (blurred when not authenticated) */}
          <form
            onSubmit={handleSubmit}
            className={`space-y-4 transition-all duration-300 ${
              !isAuthenticated && !loading
                ? "pointer-events-none select-none blur-sm opacity-60"
                : ""
            }`}
          >
            <div>
              <label
                htmlFor="feedback-message"
                className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Leave your feedback
              </label>
              <textarea
                id="feedback-message"
                rows={4}
                maxLength={1000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={!isAuthenticated || submitting}
                placeholder="Write your feedback here..."
                className="w-full resize-none rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400 dark:focus:ring-zinc-400/20"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">
                {error}
              </p>
            )}
            {success && (
              <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={!isAuthenticated || !message.trim() || submitting}
              className="w-full cursor-pointer rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50"
            >
              {submitting ? "Submitting..." : "Submit Feedback"}
            </button>
          </form>

          {/* Login / Signup Overlay (Shown only when NOT authenticated) */}
          {!loading && !isAuthenticated && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/40 p-6 text-center backdrop-blur-[2px] dark:bg-zinc-950/40">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                Log in or sign up to give feedback
              </h2>
              <p className="mt-1 max-w-sm text-sm text-zinc-600 dark:text-zinc-300">
                You can browse everyone&apos;s feedback above, but you need an
                account to post your own.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  href="/auth_components/login"
                  className="rounded-lg bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  Log in
                </Link>
                <Link
                  href="/auth_components/signup"
                  className="rounded-lg border border-gray-300 bg-white px-5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-gray-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  Sign up
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}