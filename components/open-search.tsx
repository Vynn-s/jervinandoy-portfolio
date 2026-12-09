"use client";

import { OPEN_COMMAND_MENU } from "@/components/command-menu";

// Opens the ⌘K menu from a button, for server-rendered pages.
export function OpenSearch({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_MENU))}>
      {children}
    </button>
  );
}
