"use client";

import { useEffect } from "react";

const STORAGE_KEY = "color-scheme";

function readStoredScheme(): "light" | "dark" | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function writeStoredScheme(value: "light" | "dark" | null): void {
  try {
    if (value) {
      localStorage.setItem(STORAGE_KEY, value);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Storage unavailable; theme still updates in current document
  }
}

function syncMeta(scheme: "light" | "dark" | null): void {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta) {
    meta.content = scheme ?? "light dark";
  }
}

export function ThemeToggle() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        syncMeta(readStoredScheme());
      }
    };

    const handleSystemChange = () => {
      // Re-sync meta so CSS remains aligned when following system preference
      syncMeta(readStoredScheme());
    };

    window.addEventListener("storage", handleStorage);
    media.addEventListener("change", handleSystemChange);
    return () => {
      window.removeEventListener("storage", handleStorage);
      media.removeEventListener("change", handleSystemChange);
    };
  }, []);

  const handleToggle = () => {
    const systemScheme: "light" | "dark" = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches
      ? "dark"
      : "light";
    const stored = readStoredScheme();
    const current = stored ?? systemScheme;
    const target: "light" | "dark" = current === "dark" ? "light" : "dark";

    const nextStored = target === systemScheme ? null : target;
    writeStoredScheme(nextStored);
    syncMeta(nextStored);
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleToggle}
    >
      <span className="theme-option theme-option--to-dark">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M13.2 9.8A5.5 5.5 0 0 1 6.2 2.8a5.5 5.5 0 1 0 7 7Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <span className="visually-hidden">Switch to dark theme</span>
      </span>

      <span className="theme-option theme-option--to-light">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="8"
            cy="8"
            r="3"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.6 3.6l1.05 1.05M11.35 11.35l1.05 1.05M12.4 3.6l-1.05 1.05M4.65 11.35 3.6 12.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <span className="visually-hidden">Switch to light theme</span>
      </span>
    </button>
  );
}
