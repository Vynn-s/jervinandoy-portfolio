"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { openContact } from "@/components/contact";
import { toggleTheme } from "@/components/sidebar";
import { EMAIL, GITHUB_URL, PROJECTS, WORK_LINKS } from "@/lib/data";

export const OPEN_COMMAND_MENU = "open-command-menu";

const PAGES = [
  ["Home", "/"],
  ["Projects", "/projects"],
  ["Video & motion", "/work"],
  ["Stack", "/stack"],
  ["More about me", "/about"],
  ["Links", "/links"],
];

// ⌘K / Ctrl+K menu: jump to a page or project, or run a quick action.
export function CommandMenu() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState("");

  const external = (url: string) => window.open(url, "_blank", "noopener,noreferrer");
  const commands = [
    ...PAGES.map(([label, href]) => ({ label, hint: "Page", run: () => router.push(href) })),
    ...PROJECTS.map((p) => ({ label: p.title, hint: "Project", run: () => router.push(`/projects/${p.slug}`) })),
    { label: "Contact me", hint: "Action", run: openContact },
    {
      label: "Copy email",
      hint: "Action",
      run: () =>
        navigator.clipboard.writeText(EMAIL).then(
          () => setNotice("Email copied"),
          () => window.location.assign(`mailto:${EMAIL}`),
        ),
    },
    { label: "Switch light / dark", hint: "Action", run: toggleTheme },
    { label: "Open GitHub", hint: "Link", run: () => external(GITHUB_URL) },
    ...WORK_LINKS.filter((l) => l.label === "LinkedIn").map((l) => ({ label: "Open LinkedIn", hint: "Link", run: () => external(l.href) })),
  ];
  const found = commands.filter((c) => `${c.label} ${c.hint}`.toLowerCase().includes(query.trim().toLowerCase()));

  const run = (i: number) => {
    const command = found[i];
    if (!command) return;
    dialog.current?.close();
    command.run();
  };

  useEffect(() => {
    const open = () => {
      if (dialog.current?.open) return dialog.current.close();
      setQuery("");
      setActive(0);
      dialog.current?.showModal();
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_MENU, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_MENU, open);
    };
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 2000);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    document.getElementById(`command-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <>
      <dialog ref={dialog} className="command" aria-label="Command menu" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <input
          autoFocus
          className="command-input"
          placeholder="Search pages and actions"
          role="combobox"
          aria-label="Search pages and actions"
          aria-expanded="true"
          aria-controls="command-list"
          aria-activedescendant={found.length ? `command-${active}` : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              if (found.length) setActive((active + (e.key === "ArrowDown" ? 1 : found.length - 1)) % found.length);
            } else if (e.key === "Enter") {
              e.preventDefault();
              run(active);
            }
          }}
        />
        <ul id="command-list" role="listbox" aria-label="Results" className="command-list">
          {found.map((c, i) => (
            <li key={c.label} id={`command-${i}`} role="option" aria-selected={i === active} onMouseMove={() => setActive(i)} onClick={() => run(i)}>
              <span>{c.label}</span>
              <span className="count">{c.hint}</span>
            </li>
          ))}
        </ul>
        {!found.length && <p className="command-empty">Nothing matches “{query}”.</p>}
      </dialog>
      <span className="toast" role="status">{notice}</span>
    </>
  );
}
