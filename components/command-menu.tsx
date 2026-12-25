"use client";

import { useRouter } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { openContact } from "@/components/contact";
import { NavIcons } from "@/components/icons";
import { toggleTheme } from "@/components/sidebar";
import { EMAIL, GITHUB_URL, PROJECTS, WORK_LINKS } from "@/lib/data";

export const OPEN_COMMAND_MENU = "open-command-menu";

const PAGES = [
  ["Home", "/", "home"],
  ["Projects", "/projects", "projects"],
  ["Video & motion", "/work", "video"],
  ["Stack", "/stack", "stack"],
  ["More about me", "/about", "about"],
  ["Links", "/links", "links"],
] as const;

type Command = { label: string; group: string; icon: keyof typeof NavIcons; run: () => void };

// Substring beats in-order letters ("cthd" finds CathedralFlow); no match scores 0.
function score(label: string, q: string) {
  const l = label.toLowerCase();
  const at = l.indexOf(q);
  if (at >= 0) return 100 - at - (at && l[at - 1] !== " " ? 20 : 0);
  let i = 0;
  for (const ch of l) if (ch === q[i]) i++;
  return i === q.length ? 10 : 0;
}

// ⌘K / Ctrl+K menu: jump to a page or project, or run a quick action.
export function CommandMenu() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState("");

  const external = (url: string) => window.open(url, "_blank", "noopener,noreferrer");
  const commands: Command[] = [
    ...PAGES.map(([label, href, icon]) => ({ label, group: "Pages", icon, run: () => router.push(href) })),
    ...PROJECTS.filter((p) => !p.soon).map((p) => ({ label: p.title, group: "Projects", icon: "projects" as const, run: () => router.push(`/projects/${p.slug}`) })),
    { label: "Get in touch", group: "Actions", icon: "mail", run: openContact },
    {
      label: "Copy email address",
      group: "Actions",
      icon: "copy",
      run: () =>
        navigator.clipboard.writeText(EMAIL).then(
          () => setNotice("Email copied"),
          () => window.location.assign(`mailto:${EMAIL}`),
        ),
    },
    { label: "Switch light / dark theme", group: "Actions", icon: "sun", run: toggleTheme },
    { label: "Open GitHub", group: "Links", icon: "arrowUpRight", run: () => external(GITHUB_URL) },
    ...WORK_LINKS.filter((l) => l.label === "LinkedIn").map((l) => ({ label: "Open LinkedIn", group: "Links", icon: "arrowUpRight" as const, run: () => external(l.href) })),
  ];
  const q = query.trim().toLowerCase();
  const found = q
    ? commands.map((c) => ({ c, s: score(c.label, q) })).filter((x) => x.s).sort((a, b) => b.s - a.s).map((x) => x.c)
    : commands;
  // Results are listed by group in a fixed order, so the arrow keys move through the list as it reads.
  const groups = [...new Set(found.map((c) => c.group))];
  const flat = groups.flatMap((g) => found.filter((c) => c.group === g));

  const run = (i: number) => {
    const command = flat[i];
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
          placeholder="Search pages, projects and actions"
          role="combobox"
          aria-label="Search pages and actions"
          aria-expanded="true"
          aria-controls="command-list"
          aria-activedescendant={flat.length ? `command-${active}` : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              if (flat.length) setActive((active + (e.key === "ArrowDown" ? 1 : flat.length - 1)) % flat.length);
            } else if (e.key === "Enter") {
              e.preventDefault();
              run(active);
            }
          }}
        />
        <ul id="command-list" role="listbox" aria-label="Results" className="command-list">
          {groups.map((g) => (
            <Fragment key={g}>
              <li role="presentation" className="command-group">{g}</li>
              {flat.map((c, i) => {
                if (c.group !== g) return null;
                const Icon = NavIcons[c.icon];
                return (
                  <li key={c.label} id={`command-${i}`} role="option" aria-selected={i === active} onMouseMove={() => active !== i && setActive(i)} onClick={() => run(i)}>
                    <Icon />
                    <span>{c.label}</span>
                    {i === active && <kbd className="command-enter">↵</kbd>}
                  </li>
                );
              })}
            </Fragment>
          ))}
        </ul>
        {!flat.length && <p className="command-empty">Nothing matches “{query}”. Try a page name, a project, or “theme”.</p>}
        <p className="command-foot" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>esc</kbd> close</span></p>
      </dialog>
      <span className="toast" role="status">{notice}</span>
    </>
  );
}
