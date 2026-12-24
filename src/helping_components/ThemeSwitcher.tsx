"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useAppTheme, type AppTheme } from "./ThemeProvider";

const THEME_OPTIONS: { id: AppTheme; label: string; desc: string }[] = [
  { id: "basic", label: "Basic", desc: "Clean & minimal" },
  { id: "liquid-glass", label: "Liquid Glass", desc: "Monochrome smoked glass" },
  { id: "terminal", label: "Terminal", desc: "Phosphor green console" },
  { id: "crimson", label: "Crimson", desc: "Red & white / black console" },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useAppTheme();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isHome = pathname === "/";

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={menuRef}
      className={`fixed bottom-4 z-50 sm:bottom-6 ${
        isHome ? "left-1/2 -translate-x-1/2" : "right-4 sm:right-6"
      }`}
    >
      {/* Dropdown Menu (opens upward) */}
      {open && (
        <div
          className={`absolute bottom-14 w-52 max-w-[calc(100vw-2rem)] rounded-2xl border border-gray-200 bg-white/95 p-1.5 shadow-xl backdrop-blur-md transition-all dark:border-zinc-800 dark:bg-zinc-950/95 ${
            isHome
              ? "left-1/2 origin-bottom -translate-x-1/2"
              : "right-0 origin-bottom-right"
          }`}
        >
          <div className="px-3 py-1.5 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
            App Theme
          </div>
          {THEME_OPTIONS.map((opt) => {
            const isActive = theme === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setTheme(opt.id);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left transition-colors ${
                  isActive
                    ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                    : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                }`}
              >
                <div>
                  <div className="text-sm font-medium">{opt.label}</div>
                  <div
                    className={`text-[11px] ${
                      isActive
                        ? "text-zinc-300 dark:text-zinc-600"
                        : "text-zinc-500 dark:text-zinc-400"
                    }`}
                  >
                    {opt.desc}
                  </div>
                </div>
                {isActive && <span className="text-xs font-bold">✓</span>}
              </button>
            );
          })}
        </div>
      )}

      {/* Floating Pill Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Choose app theme"
        aria-expanded={open}
        className="flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-gray-200 bg-white/90 px-4 py-2.5 text-sm font-medium text-zinc-800 shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-100"
      >
        <svg
          className="h-4 w-4 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
        <span>Switch Theme</span>
      </button>
    </div>
  );
}