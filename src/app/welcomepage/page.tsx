"use client";

import { useEffect, useState } from "react";
import {useRouter} from "next/navigation";

export default function WelcomePage() {
  const [isDark, setIsDark] = useState(false);
  const [greetToggle, setGreetToggle] = useState(false);
  const router = useRouter();

  // Sync the initial toggle state with the current document class
  useEffect(() => {
    const root = document.documentElement;
    setIsDark(root.classList.contains("dark"));
  }, []);

  // Alternate the two characters' speech bubbles between "welcome" and "hi there"
  useEffect(() => {
    const interval = setInterval(() => {
      setGreetToggle((prev) => !prev);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !isDark;
    setIsDark(nextDark);
    root.classList.toggle("dark", nextDark);
  };

  const handleEnter = () => {
    // Replace this with your navigation or action (e.g., router.push('/dashboard'))
    router.push("/navbar_components/myprofile");
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-4 text-center transition-colors duration-200 dark:bg-zinc-950">
      {/* Custom animations for waving hands, blinking eyes, and lively hops */}
      <style>{`
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(28deg); }
          75% { transform: rotate(-18deg); }
        }
        @keyframes blink {
          0%, 92%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.1); }
        }
        @keyframes hop {
          0%, 100% { transform: translateY(0) scaleY(1) scaleX(1); }
          15% { transform: translateY(0) scaleY(0.92) scaleX(1.06); }
          50% { transform: translateY(-22px) scaleY(1.05) scaleX(0.96); }
          85% { transform: translateY(0) scaleY(0.94) scaleX(1.04); }
        }
        .animate-wave {
          animation: wave 1.4s ease-in-out infinite;
          transform-origin: bottom center;
        }
        .animate-blink {
          animation: blink 4s infinite;
          transform-origin: center;
        }
        .animate-hop {
          animation: hop 2.6s ease-in-out infinite;
        }
      `}</style>

      {/* Background Layer */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* CHARACTER 1: Big Round Giant (Top-Left) */}
        <div
          className="animate-hop absolute top-[10%] left-[6%] flex flex-col items-center"
          style={{ animationDuration: "3.4s", animationDelay: "0s" }}
        >
          <span className="mb-1.5 min-w-19 rounded-full bg-zinc-100 px-3 py-0.5 text-xs font-medium text-zinc-700 shadow-sm transition-all duration-300 dark:bg-zinc-800 dark:text-zinc-200">
            {greetToggle ? "hi there" : "welcome"}
          </span>
          <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full bg-zinc-300/80 shadow-sm dark:bg-zinc-700/70">
            <span className="animate-wave absolute -left-6 top-11 h-4 w-7 rounded-full bg-zinc-300/90 dark:bg-zinc-700/80" />
            <span
              className="animate-wave absolute -right-6 top-11 h-4 w-7 rounded-full bg-zinc-300/90 dark:bg-zinc-700/80"
              style={{ animationDelay: "0.4s" }}
            />
            <div className="flex gap-5">
              <span className="animate-blink h-3.5 w-3.5 rounded-full bg-zinc-900 dark:bg-zinc-50" />
              <span className="animate-blink h-3.5 w-3.5 rounded-full bg-zinc-900 dark:bg-zinc-50" />
            </div>
            <div className="mt-2 h-3.5 w-8 rounded-b-full border-b-2 border-zinc-900 dark:border-zinc-50" />
          </div>
        </div>

        {/* CHARACTER 2: Tall Friendly Pillar (Bottom-Right) */}
        <div
          className="animate-hop absolute right-[8%] bottom-[12%] flex flex-col items-center"
          style={{ animationDuration: "2.9s", animationDelay: "0.6s" }}
        >
          <span className="mb-1.5 min-w-[19] rounded-full bg-zinc-100 px-3 py-0.5 text-xs font-medium text-zinc-700 shadow-sm transition-all duration-300 dark:bg-zinc-800 dark:text-zinc-200">
            {greetToggle ? "welcome" : "hi there"}
          </span>
          <div className="relative flex h-28 w-16 flex-col items-center justify-start rounded-full bg-gray-300/85 pt-7 shadow-sm dark:bg-zinc-800/80">
            <span
              className="animate-wave absolute -left-4 top-12 h-3 w-5 rounded-full bg-gray-300/90 dark:bg-zinc-800/90"
              style={{ animationDelay: "0.2s" }}
            />
            <span className="animate-wave absolute -right-4 top-12 h-3 w-5 rounded-full bg-gray-300/90 dark:bg-zinc-800/90" />
            <div className="flex gap-3">
              <span
                className="animate-blink h-2.5 w-2.5 rounded-full bg-zinc-900 dark:bg-zinc-50"
                style={{ animationDelay: "1.1s" }}
              />
              <span
                className="animate-blink h-2.5 w-2.5 rounded-full bg-zinc-900 dark:bg-zinc-50"
                style={{ animationDelay: "1.1s" }}
              />
            </div>
            <div className="mt-2 h-2 w-5 rounded-b-full border-b-2 border-zinc-900 dark:border-zinc-50" />
          </div>
        </div>

        {/* Plain Bouncing Shapes (no faces or hands) */}
        <div
          className="absolute top-[16%] right-[12%] h-20 w-20 animate-bounce rounded-2xl bg-zinc-200/80 dark:bg-zinc-800/60"
          style={{ animationDuration: "3.2s", animationDelay: "0.3s" }}
        />
        <div
          className="absolute top-[42%] left-[16%] h-10 w-10 animate-bounce rounded-full bg-zinc-200/90 dark:bg-zinc-800/75"
          style={{ animationDuration: "2.1s", animationDelay: "0.2s" }}
        />
        <div
          className="absolute bottom-[14%] left-[10%] h-14 w-28 animate-bounce rounded-2xl bg-zinc-200/80 dark:bg-zinc-800/55"
          style={{ animationDuration: "3.5s", animationDelay: "0.8s" }}
        />
        <div
          className="absolute top-[44%] right-[18%] h-20 w-10 animate-bounce rounded-full bg-zinc-300/65 dark:bg-zinc-700/50"
          style={{ animationDuration: "2.6s", animationDelay: "0.9s" }}
        />
        <div
          className="absolute top-[14%] left-[44%] h-11 w-11 animate-bounce rounded-xl bg-gray-300/70 dark:bg-zinc-800/65"
          style={{ animationDuration: "1.9s", animationDelay: "0.4s" }}
        />
        <div
          className="absolute bottom-[10%] left-[40%] h-10 w-20 animate-bounce rounded-full bg-zinc-300/60 dark:bg-zinc-700/45"
          style={{ animationDuration: "2.5s", animationDelay: "1.2s" }}
        />
      </div>

      {/* Theme Toggle Switch */}
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Toggle dark mode"
        onClick={toggleTheme}
        className="absolute top-6 right-6 z-20 inline-flex h-7 w-12 cursor-pointer items-center rounded-full bg-zinc-200 p-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:bg-zinc-800 dark:focus-visible:outline-zinc-50"
      >
        <span
          className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 dark:bg-zinc-950 ${
            isDark ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 transition-colors duration-200 dark:text-zinc-50 sm:text-5xl">
          Welcome Human!
        </h1>

        <button
          type="button"
          onClick={handleEnter}
          className="mt-8 cursor-pointer rounded-lg bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50"
        >
          enter
        </button>

      </div>
    </main>
  );
}