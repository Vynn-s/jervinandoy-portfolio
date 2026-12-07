"use client";

import { useRef, useState, type ReactNode } from "react";

// Copies the address instead of opening a mail app. Falls back to the mailto link if the clipboard is unavailable.
export function CopyEmail({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  return (
    <>
      <a
        href={href}
        className={className}
        onClick={(e) => {
          if (!navigator.clipboard) return;
          e.preventDefault();
          navigator.clipboard.writeText(href.replace("mailto:", "")).then(
            () => {
              setCopied(true);
              clearTimeout(timer.current);
              timer.current = setTimeout(() => setCopied(false), 2000);
            },
            () => (location.href = href),
          );
        }}
      >
        {children}
      </a>
      <span className="toast" role="status">{copied ? "Copied to clipboard" : ""}</span>
    </>
  );
}
