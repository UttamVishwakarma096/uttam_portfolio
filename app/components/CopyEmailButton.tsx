"use client";

import { useEffect, useRef, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
}

let lastAnnouncement = "";

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [announcement, setAnnouncement] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const report = (ok: boolean) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setStatus("idle");
    setAnnouncement("");

    let message = ok ? "Copied" : "Copy failed";
    if (message === lastAnnouncement) {
      message += "\u00A0";
    }
    lastAnnouncement = message;

    requestAnimationFrame(() => {
      setStatus(ok ? "copied" : "failed");
      setAnnouncement(message);
    });

    timerRef.current = setTimeout(() => {
      setStatus("idle");
      setAnnouncement("");
    }, 2200);
  };

  const handleCopy = async () => {
    if (!navigator.clipboard?.writeText) {
      report(legacyCopy(email));
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      report(true);
    } catch {
      report(legacyCopy(email));
    }
  };

  return (
    <span className="copy-wrap">
      <button
        type="button"
        className="copy-button"
        onClick={handleCopy}
        data-copied={status === "copied" ? "" : undefined}
        data-failed={status === "failed" ? "" : undefined}
      >
        {status === "copied" ? (
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.5 8.5l3 3 6-7"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="5.5"
              y="5.5"
              width="8"
              height="8"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M10.5 5.5V4A1.5 1.5 0 0 0 9 2.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        )}
        <span>Copy email</span>
      </button>
      <span className="copy-tip" role="status">
        {announcement}
      </span>
    </span>
  );
}
