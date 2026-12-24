"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Navbar from "@/helping_components/NavBar";

export default function LogoutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    setLoading(true);
    setError("");
    try {
      await axios.get("/api/users/logout");
      router.push("/auth_components/login");
    } catch (err: any) {
      setError(
        err.response?.data?.error || "Could not log out. Please try again."
      );
      setLoading(false);
    }
  };

  const handleStay = () => {
    router.back();
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-100 px-4 py-12 transition-colors duration-200 dark:bg-zinc-900">
      {/* Shared Floating Navbar */}
      <Navbar />

      {/* Bouncing Sad Face Shapes Background */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Sad Shape 1: Top-Left Circle */}
        <div
          className="absolute top-[14%] left-[8%] flex animate-bounce flex-col items-center"
          style={{ animationDuration: "3.4s", animationDelay: "0s" }}
        >
          <span className="mb-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 shadow-sm dark:bg-zinc-800 dark:text-zinc-300">
            don&apos;t go...
          </span>
          <div className="relative flex h-16 w-16 flex-col items-center justify-center rounded-full bg-zinc-300/80 shadow-sm dark:bg-zinc-700/70">
            {/* Eyes */}
            <div className="flex gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-900 dark:bg-zinc-50" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-900 dark:bg-zinc-50" />
            </div>
            {/* Tear */}
            <span className="absolute top-8 left-4 h-2 w-1.5 rounded-full bg-zinc-500/70 dark:bg-zinc-300/70" />
            {/* Frown */}
            <div className="mt-2 h-2.5 w-5 rounded-t-full border-t-2 border-zinc-900 dark:border-zinc-50" />
          </div>
        </div>

        {/* Sad Shape 2: Top-Right Rounded Square */}
        <div
          className="absolute top-[18%] right-[10%] flex animate-bounce flex-col items-center"
          style={{ animationDuration: "3.0s", animationDelay: "0.4s" }}
        >
          <span className="mb-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 shadow-sm dark:bg-zinc-800 dark:text-zinc-300">
            aww :(
          </span>
          <div className="relative flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-gray-300/85 shadow-sm dark:bg-zinc-800/80">
            {/* Eyes */}
            <div className="flex gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-900 dark:bg-zinc-50" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-900 dark:bg-zinc-50" />
            </div>
            {/* Frown */}
            <div className="mt-2 h-2.5 w-5 rounded-t-full border-t-2 border-zinc-900 dark:border-zinc-50" />
          </div>
        </div>

        {/* Sad Shape 3: Bottom-Left Rounded Box */}
        <div
          className="absolute bottom-[16%] left-[12%] flex animate-bounce flex-col items-center"
          style={{ animationDuration: "4.0s", animationDelay: "0.8s" }}
        >
          <span className="mb-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 shadow-sm dark:bg-zinc-800 dark:text-zinc-300">
            stay a bit?
          </span>
          <div className="relative flex h-20 w-20 flex-col items-center justify-center rounded-3xl bg-zinc-200/90 shadow-sm dark:bg-zinc-800/75">
            {/* Eyes */}
            <div className="flex gap-4">
              <span className="h-3 w-3 rounded-full bg-zinc-900 dark:bg-zinc-50" />
              <span className="h-3 w-3 rounded-full bg-zinc-900 dark:bg-zinc-50" />
            </div>
            {/* Tear */}
            <span className="absolute top-10 right-5 h-2.5 w-1.5 rounded-full bg-zinc-500/70 dark:bg-zinc-300/70" />
            {/* Frown */}
            <div className="mt-2.5 h-3 w-6 rounded-t-full border-t-2 border-zinc-900 dark:border-zinc-50" />
          </div>
        </div>

        {/* Sad Shape 4: Bottom-Right Circle */}
        <div
          className="absolute right-[10%] bottom-[14%] flex animate-bounce flex-col items-center"
          style={{ animationDuration: "3.2s", animationDelay: "1.2s" }}
        >
          <span className="mb-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 shadow-sm dark:bg-zinc-800 dark:text-zinc-300">
            bye...
          </span>
          <div className="relative flex h-16 w-16 flex-col items-center justify-center rounded-full bg-gray-400/35 shadow-sm dark:bg-zinc-600/50">
            {/* Eyes */}
            <div className="flex gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-900 dark:bg-zinc-50" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-900 dark:bg-zinc-50" />
            </div>
            {/* Frown */}
            <div className="mt-2 h-2.5 w-5 rounded-t-full border-t-2 border-zinc-900 dark:border-zinc-50" />
          </div>
        </div>

        {/* Extra small sad shape: Middle-Left */}
        <div
          className="absolute top-[52%] left-[5%] flex h-12 w-12 animate-bounce flex-col items-center justify-center rounded-xl bg-zinc-300/60 dark:bg-zinc-700/50"
          style={{ animationDuration: "2.8s", animationDelay: "0.2s" }}
        >
          <div className="flex gap-2">
            <span className="h-2 w-2 rounded-full bg-zinc-900 dark:bg-zinc-50" />
            <span className="h-2 w-2 rounded-full bg-zinc-900 dark:bg-zinc-50" />
          </div>
          <div className="mt-1.5 h-2 w-4 rounded-t-full border-t-2 border-zinc-900 dark:border-zinc-50" />
        </div>

        {/* Extra sad shape: Middle-Right */}
        <div
          className="absolute top-[48%] right-[6%] flex h-14 w-14 animate-bounce flex-col items-center justify-center rounded-full bg-gray-200/80 dark:bg-zinc-800/60"
          style={{ animationDuration: "4.2s", animationDelay: "0.6s" }}
        >
          <div className="flex gap-2.5">
            <span className="h-2 w-2 rounded-full bg-zinc-900 dark:bg-zinc-50" />
            <span className="h-2 w-2 rounded-full bg-zinc-900 dark:bg-zinc-50" />
          </div>
          <div className="mt-1.5 h-2 w-4 rounded-t-full border-t-2 border-zinc-900 dark:border-zinc-50" />
        </div>
      </div>

      {/* Main Confirmation Card */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-gray-200 bg-white/95 p-8 text-center shadow-sm backdrop-blur-xs transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-950/95">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
          <svg
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <circle cx="12" cy="12" r="9" />
            <path strokeLinecap="round" d="M9 10h.01M15 10h.01" />
            <path
              strokeLinecap="round"
              d="M8.5 16c1-1.3 2.2-2 3.5-2s2.5.7 3.5 2"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {loading ? "Logging out..." : "Are you sure you want to go?"}
        </h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          You&apos;ll need to log back in to leave feedback or access your
          account.
        </p>

        {error && (
          <p className="mt-4 text-xs font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <div className="mt-8 space-y-3">
          <button
            type="button"
            onClick={handleStay}
            disabled={loading}
            className="w-full cursor-pointer rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50"
          >
            No, keep me logged in
          </button>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loading}
            className="w-full cursor-pointer rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:focus-visible:outline-zinc-50"
          >
            {loading ? "Logging out..." : "Yes, log me out"}
          </button>
        </div>
      </div>
    </main>
  );
}