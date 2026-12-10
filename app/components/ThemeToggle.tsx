"use client";

import { useEffect, useRef, type MouseEvent } from "react";

const STORAGE_KEY = "color-scheme";
const THEME_COLORS = {
  light: "#f2f0ea",
  dark: "#121917",
} as const;
const THEME_REVEAL_FEATHER_PX = 220;
const FALLBACK_SMOOTHING_MS = 380;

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
  const colorSchemeMeta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (colorSchemeMeta) {
    colorSchemeMeta.content = scheme ?? "light dark";
  }

  const themeColorMetas = document.querySelectorAll<HTMLMetaElement>(
    'meta[name="theme-color"]'
  );
  themeColorMetas.forEach((meta) => {
    if (scheme) {
      meta.content = THEME_COLORS[scheme];
    } else {
      meta.content = meta.media.includes("dark")
        ? THEME_COLORS.dark
        : THEME_COLORS.light;
    }
  });
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ThemeToggle() {
  const activeTransitionRef = useRef<ViewTransition | null>(null);
  const smoothingTimerRef = useRef<number | null>(null);

  const triggerFallbackSmoothing = (applyUpdate: () => void) => {
    const root = document.documentElement;
    if (prefersReducedMotion()) {
      applyUpdate();
      return;
    }

    if (smoothingTimerRef.current !== null) {
      window.clearTimeout(smoothingTimerRef.current);
    }

    root.dataset.themeSmoothing = "true";
    applyUpdate();

    smoothingTimerRef.current = window.setTimeout(() => {
      delete root.dataset.themeSmoothing;
      smoothingTimerRef.current = null;
    }, FALLBACK_SMOOTHING_MS);
  };

  useEffect(() => {
    syncMeta(readStoredScheme());
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        triggerFallbackSmoothing(() => syncMeta(readStoredScheme()));
      }
    };

    const handleSystemChange = () => {
      // Re-sync meta so CSS remains aligned when following system preference
      triggerFallbackSmoothing(() => syncMeta(readStoredScheme()));
    };

    window.addEventListener("storage", handleStorage);
    media.addEventListener("change", handleSystemChange);
    return () => {
      window.removeEventListener("storage", handleStorage);
      media.removeEventListener("change", handleSystemChange);
      if (smoothingTimerRef.current !== null) {
        window.clearTimeout(smoothingTimerRef.current);
      }
      if (activeTransitionRef.current) {
        const root = document.documentElement;
        delete root.dataset.themeTransition;
        root.style.removeProperty("--theme-reveal-x");
        root.style.removeProperty("--theme-reveal-y");
        root.style.removeProperty("--theme-reveal-end");
        root.style.removeProperty("--theme-header-height");
        activeTransitionRef.current = null;
      }
    };
  }, []);

  const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
    const systemScheme: "light" | "dark" = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches
      ? "dark"
      : "light";
    const stored = readStoredScheme();
    const current = stored ?? systemScheme;
    const target: "light" | "dark" = current === "dark" ? "light" : "dark";
    const nextStored = target === systemScheme ? null : target;

    const applyTheme = () => {
      writeStoredScheme(nextStored);
      syncMeta(nextStored);
    };

    if (prefersReducedMotion()) {
      applyTheme();
      return;
    }

    if (typeof document.startViewTransition !== "function") {
      triggerFallbackSmoothing(applyTheme);
      return;
    }

    const root = document.documentElement;
    if (smoothingTimerRef.current !== null) {
      window.clearTimeout(smoothingTimerRef.current);
      smoothingTimerRef.current = null;
    }
    delete root.dataset.themeSmoothing;
    delete root.dataset.skillsTransition;

    const isPointerClick =
      event.detail > 0 && (event.clientX !== 0 || event.clientY !== 0);
    const rect = event.currentTarget.getBoundingClientRect();
    const x = isPointerClick ? event.clientX : rect.left + rect.width / 2;
    const y = isPointerClick ? event.clientY : rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const header = document.querySelector<HTMLElement>(".site-header");
    if (header) {
      root.style.setProperty(
        "--theme-header-height",
        `${header.getBoundingClientRect().height}px`
      );
    } else {
      root.style.removeProperty("--theme-header-height");
    }

    root.style.setProperty("--theme-reveal-x", `${x}px`);
    root.style.setProperty("--theme-reveal-y", `${y}px`);
    root.style.setProperty(
      "--theme-reveal-end",
      `${endRadius + THEME_REVEAL_FEATHER_PX}px`
    );
    root.dataset.themeTransition = "true";

    const transition = document.startViewTransition(applyTheme);
    activeTransitionRef.current = transition;

    transition.finished
      .finally(() => {
        if (activeTransitionRef.current === transition) {
          delete root.dataset.themeTransition;
          root.style.removeProperty("--theme-reveal-x");
          root.style.removeProperty("--theme-reveal-y");
          root.style.removeProperty("--theme-reveal-end");
          root.style.removeProperty("--theme-header-height");
          activeTransitionRef.current = null;
        }
      })
      .catch(() => {
        // Ignore cleanup errors on aborted transitions
      });
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleToggle}
    >
      <span className="theme-toggle-icon">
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
      </span>
    </button>
  );
}
