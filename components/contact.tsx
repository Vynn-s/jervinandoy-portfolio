"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { NavIcons, SocialIcon } from "@/components/icons";
import { toast } from "@/components/toast";
import { EMAIL, MESSENGER_URL, PHONE, RESUME_PATH, WORK_LINKS } from "@/lib/data";

const OPEN_CONTACT = "open-contact";
const SUBJECT = "Hello from your portfolio";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}`;
const GMAIL = `https://mail.google.com/mail/?${new URLSearchParams({ view: "cm", fs: "1", to: EMAIL, su: SUBJECT })}`;

export const openContact = () => window.dispatchEvent(new Event(OPEN_CONTACT));

// A real mailto link, so it still works if JavaScript does not. With it, the click opens the pop-up instead.
export function ContactButton({ className, label, onOpen, magnetic, children }: { className?: string; label?: string; onOpen?: () => void; magnetic?: boolean; children: ReactNode }) {
  return (
    <a
      href={MAILTO}
      className={className}
      aria-label={label}
      aria-haspopup="dialog"
      data-magnetic={magnetic || undefined}
      onClick={(e) => {
        e.preventDefault();
        onOpen?.();
        openContact();
      }}
    >
      {children}
    </a>
  );
}

export function ContactCta() {
  return (
    <section className="cta">
      <h2 className="cta-title">Hiring, or have something to build?</h2>
      <p className="lead">Internships, full-time roles and freelance projects are all welcome. Send a short note on what you need and I will take it from there.</p>
      <ContactButton className="btn btn-dark" magnetic>Contact me</ContactButton>
    </section>
  );
}

export function ContactDialog({ resume }: { resume: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const address = useRef<HTMLSpanElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const open = () => {
      setCopied(false);
      if (!dialog.current?.open) dialog.current?.showModal();
    };
    window.addEventListener(OPEN_CONTACT, open);
    return () => window.removeEventListener(OPEN_CONTACT, open);
  }, []);

  // The confirmation fades back to "Copy" after a moment.
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = () =>
    navigator.clipboard?.writeText(EMAIL).then(
      () => { setCopied(true); toast("Email copied"); },
      // Clipboard refused: select the address so it can be copied by hand.
      () => getSelection()?.selectAllChildren(address.current!),
    ) ?? getSelection()?.selectAllChildren(address.current!);

  const others = [
    MESSENGER_URL && { label: "Message on Messenger", href: MESSENGER_URL, icon: <SocialIcon name="facebook" />, external: true },
    PHONE && { label: PHONE, href: `tel:${PHONE.replace(/[^+\d]/g, "")}`, icon: <SocialIcon name="phone" />, external: false },
    ...WORK_LINKS.filter((l) => l.label === "LinkedIn").map((l) => ({ label: "Message on LinkedIn", href: l.href, icon: <SocialIcon name="linkedin" />, external: true })),
  ].filter((x) => !!x);

  return (
    <dialog ref={dialog} className="contact" aria-labelledby="contact-title" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
      <div className="contact-body">
        <h2 id="contact-title" className="contact-title">Contact me</h2>
        <div className="contact-address">
          <span ref={address} className="contact-email">{EMAIL}</span>
          <button type="button" className="contact-copy" data-copy-email onClick={copy} data-copied={copied || undefined}>
            {copied ? <NavIcons.check /> : <NavIcons.copy />}
            {copied ? "Copied" : "Copy"}
          </button>
          <span className="sr-only" role="status" aria-live="polite">{copied ? "Email address copied" : ""}</span>
        </div>
        <div className="contact-actions">
          <a href={GMAIL} target="_blank" rel="noreferrer" className="btn btn-dark">Open in Gmail</a>
          <a href={MAILTO} className="btn btn-light">Open mail app</a>
        </div>
        <div className="stack-v">
          {others.map((o) => (
            <a key={o.href} href={o.href} className="contact-row" {...(o.external && { target: "_blank", rel: "noreferrer" })}>
              {o.icon}
              <span>{o.label}</span>
              <NavIcons.arrowUpRight />
            </a>
          ))}
          {resume && (
            <a href={RESUME_PATH} download className="contact-row">
              <NavIcons.resources />
              <span>Download résumé</span>
              <NavIcons.arrowRight />
            </a>
          )}
        </div>
        <button type="button" className="icon-btn contact-close" aria-label="Close" onClick={() => dialog.current?.close()}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" /></svg>
        </button>
      </div>
    </dialog>
  );
}
