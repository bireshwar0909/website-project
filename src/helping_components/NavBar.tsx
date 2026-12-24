"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import axios from "axios";

const NAV_ITEMS = [
  { href: "/navbar_components/myprofile", label: "Profile" },
  { href: "/navbar_components/certificates", label: "Certifications" },
  { href: "/navbar_components/projects", label: "Projects" },
  { href: "/navbar_components/feedback", label: "Give Feedback" },
  { href: "/navbar_components/ask-ai", label: "Ask AI" },
  { href: "/navbar_components/games", label: "Games" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync dark mode toggle with <html> class
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  // Close the avatar dropdown whenever the page loads or route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Check if user is logged in and read their username
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get("/api/users/login", {
          headers: { "Cache-Control": "no-store" },
        });
        setIsAuthenticated(Boolean(res.data.isAuthenticated));
        setUsername(
          res.data.username ||
            res.data.user?.username ||
            res.data.user?.name ||
            ""
        );
      } catch {
        setIsAuthenticated(false);
        setUsername("");
      }
    };

    checkAuth();
  }, [pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
  };

  const handleLogout = async () => {
    try {
      setMenuOpen(false);
      router.push("/auth_components/logout"); // Navigate to the logout page first
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-30 flex justify-center px-3 sm:top-6 sm:px-4">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex max-w-full items-center gap-1 rounded-full border border-gray-200 bg-white/90 px-2 py-2 shadow-md backdrop-blur-md transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-950/90"
      >
        {/* Scrollable Links & Toggle (keeps dropdown unclipped) */}
        <div className="flex min-w-0 flex-nowrap items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                  isActive
                    ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Divider */}
          <div className="mx-1 h-5 w-px shrink-0 bg-gray-200 dark:bg-zinc-800" />

          {/* Labeled Theme Toggle Switch */}
          <div className="flex shrink-0 items-center gap-1.5 px-1">
            <span className="text-xs font-medium whitespace-nowrap text-zinc-600 dark:text-zinc-300">
              {isDark ? "Dark" : "Light"}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label="Toggle dark mode"
              onClick={toggleTheme}
              className="inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-zinc-200 p-0.5 transition-colors duration-200 dark:bg-zinc-800"
            >
              <span
                className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 dark:bg-zinc-950 ${
                  isDark ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Avatar Dropdown (OUTSIDE overflow-x-auto so it never clips) */}
        <div className="relative ml-1.5 shrink-0" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Account menu"
            aria-expanded={menuOpen}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-zinc-100 text-zinc-700 transition-colors hover:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>

          {menuOpen && (
            <div className="absolute right-0 z-50 mt-2 w-44 origin-top-right rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
              {isAuthenticated ? (
                <div className="flex flex-col gap-1">
                  <div className="truncate px-3 py-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-200">
                    Hi, {username || "User"}
                  </div>
                  <div className="mx-1 h-px bg-gray-200 dark:bg-zinc-800" />
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-0.5">
                  <Link
                    href="/auth_components/login"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/auth_components/signup"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}