"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";

export default function AdminPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("/api/admin/login", {
        username,
        password,
      });

      if (res.data?.success) {
        setIsAuthenticated(true);
        setPassword("");
      }
    } catch (err: any) {
      setError(
        err.response?.data?.error || "Invalid username or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-100 px-4 py-12 transition-colors duration-200 dark:bg-zinc-900">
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
      </div>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-gray-200 bg-white/95 p-8 shadow-sm backdrop-blur-xs transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-950/95">
        {!isAuthenticated ? (
          <>
            <div className="mb-8 text-center">
              <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                Admin Access
              </h1>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                Enter your admin credentials to continue.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label
                  htmlFor="admin-username"
                  className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Username
                </label>
                <input
                  id="admin-username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter admin username"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400 dark:focus:ring-zinc-400/20"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400 dark:focus:ring-zinc-400/20"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || !username || !password}
                className="w-full cursor-pointer rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {loading ? "Verifying..." : "Sign in"}
              </button>
            </form>
          </>
        ) : (
          <div className="space-y-6 text-center">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                Admin Dashboard
              </h1>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                Welcome back. Choose what you would like to add.
              </p>
            </div>

            <div className="space-y-3">
              <Link
                href="/admin_components/addexperience"
                className="flex w-full items-center justify-center rounded-lg bg-zinc-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Add Experience
              </Link>

              <Link
                href="/admin_components/addproject"
                className="flex w-full items-center justify-center rounded-lg border border-gray-300 bg-transparent px-4 py-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-gray-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                Add Projects
              </Link>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsAuthenticated(false);
                setUsername("");
                setPassword("");
              }}
              className="cursor-pointer text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              Lock Admin Page
            </button>
          </div>
        )}
      </div>
    </main>
  );
}