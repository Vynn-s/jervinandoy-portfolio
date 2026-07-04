"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import FaultyTerminal from "@/components/FaultyTerminal";
import Masonry from "@/components/Masonry";

const projects = [
  {
    title: "CathedralFlow",
    type: "Capstone Project",
    description:
      "A governance-centered workflow automation system for San Pedro Cathedral, Davao City, built around role-based request processing and parish operations.",
    details:
      "Frontend on Vercel with React, TypeScript, Tailwind, and shadcn/ui. Backend on Render with Node.js/Express, AWS Cognito authentication for Requester, Parish Secretary, and Admin roles, and Supabase PostgreSQL. Built using Design Science Research and evaluated with ISO/IEC 25010, SUS, and TAM.",
    tags: ["React", "TypeScript", "Tailwind", "Node.js", "AWS Cognito", "Supabase"],
  },
  {
    title: "Inventory / Sales System",
    type: "Software Project",
    description: "Details coming soon.",
    details: "Project specifics, role, stack, and links will be added once confirmed.",
    tags: ["Details coming soon"],
  },
  {
    title: "Group Event Scheduling System",
    type: "Software Project",
    description: "Details coming soon.",
    details: "Project specifics, role, stack, and links will be added once confirmed.",
    tags: ["Details coming soon"],
  },
  {
    title: "Rizal Digital Timeline",
    type: "Academic Web Project",
    description:
      "A web-based timeline project for a Jose Rizal subject, focused on presenting historical milestones in a clear digital format.",
    details: "Additional stack details and links can be added after review.",
    tags: ["Web", "Academic", "Timeline"],
  },
  {
    title: "Volunteer UI/UX Design Role",
    type: "Design Contribution",
    description:
      "Volunteer design contribution focused on interface clarity, user flow, and visual structure.",
    details: "Scope, artifacts, and impact notes will be added once confirmed.",
    tags: ["UI/UX", "Volunteer", "Design"],
  },
];

const skills = [
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"] },
  { label: "Backend", items: ["Node.js", "Express", "REST APIs", "Role-based access"] },
  { label: "Cloud / DB", items: ["AWS Cognito", "Supabase", "PostgreSQL", "Vercel", "Render"] },
  { label: "Design", items: ["UI/UX", "Wireframes", "Prototyping", "Responsive layouts"] },
  { label: "Video", items: ["Freelance editing", "Short-form edits", "Motion pacing", "3+ years"] },
];

const videoItems = [
  {
    id: "edit-1",
    img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=85",
    url: "#video",
    height: 420,
  },
  {
    id: "edit-2",
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
    url: "#video",
    height: 240,
  },
  {
    id: "edit-3",
    img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=85",
    url: "#video",
    height: 520,
  },
  {
    id: "edit-4",
    img: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=900&q=85",
    url: "#video",
    height: 230,
  },
  {
    id: "edit-5",
    img: "https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&w=900&q=85",
    url: "#video",
    height: 560,
  },
  {
    id: "edit-6",
    img: "https://images.unsplash.com/photo-1616469829941-c7200edec809?auto=format&fit=crop&w=900&q=85",
    url: "#video",
    height: 380,
  },
  {
    id: "edit-7",
    img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=85",
    url: "#video",
    height: 480,
  },
  {
    id: "edit-8",
    img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=85",
    url: "#video",
    height: 220,
  },
  {
    id: "edit-9",
    img: "https://images.unsplash.com/photo-1497015289639-54688650d173?auto=format&fit=crop&w=1200&q=85",
    url: "#video",
    height: 260,
  },
  {
    id: "edit-10",
    img: "https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?auto=format&fit=crop&w=1200&q=85",
    url: "#video",
    height: 250,
  },
  {
    id: "edit-11",
    img: "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=1200&q=85",
    url: "#video",
    height: 270,
  },
];

const certifications = [
  {
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services Training and Certification",
    status: "Earned",
    badge: "https://images.credly.com/images/4d4693bb-530e-4bca-9327-de07f3aa2348/image.png",
    url: "https://www.credly.com/org/amazon-web-services/badge/aws-certified-ai-practitioner",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 28, filter: "blur(10px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
};

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <motion.div {...fadeUp} className="mb-8 max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-7 text-slate-300">{text}</p> : null}
    </motion.div>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.54V9H7.1v11.45Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path fillRule="evenodd" d="M12 2C6.48 2 2 6.59 2 12.25c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.35 9.35 0 0 1 12 6.94c.85 0 1.7.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.05 10.05 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" clipRule="evenodd" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  const scrollToSection = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault();
    const target = document.querySelector(targetId);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = window.scrollY;
    const headerOffset = 72;
    const end = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    const distance = end - start;
    const duration = prefersReducedMotion ? 0 : 900;
    const startTime = performance.now();
    const easeInOutCubic = (progress: number) =>
      progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    if (duration === 0) {
      window.scrollTo(0, end);
      return;
    }

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, start + distance * easeInOutCubic(progress));

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 2300);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#02040a] text-slate-100">
      <AnimatePresence>
        {showIntro ? (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#02040a]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          >
            <motion.div
              className="absolute h-32 w-32 rounded-full border border-cyan-200/30 bg-cyan-300/10 shadow-[0_0_120px_rgba(34,211,238,0.55)]"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [0.6, 1, 15], opacity: [0, 0.72, 0] }}
              transition={{ duration: 2.25, times: [0, 0.48, 1], ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.div
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.34),transparent_36%),linear-gradient(180deg,#02040a,#050816)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.18, 0.75, 0] }}
              transition={{ duration: 2.25, times: [0, 0.35, 0.74, 1], ease: "easeInOut" }}
            />
            <motion.div
              className="relative text-center"
              initial={{ opacity: 0, y: 18, filter: "blur(12px)" }}
              animate={{ opacity: [0, 1, 1, 0], y: [18, 0, 0, -14], filter: ["blur(12px)", "blur(0px)", "blur(0px)", "blur(8px)"] }}
              transition={{ duration: 2, times: [0, 0.28, 0.72, 1], ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.55em] text-cyan-200/80 sm:text-sm">
                Portfolio
              </p>
              <h1 className="mt-4 text-5xl font-black tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl">
                Jervin Andoy
              </h1>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.22),transparent_34%),radial-gradient(circle_at_85%_20%,rgba(129,140,248,0.16),transparent_28%),linear-gradient(180deg,#02040a,#050816_45%,#02040a)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-35 [background-image:radial-gradient(circle,rgba(125,249,255,0.55)_1px,transparent_1px)] [background-size:38px_38px]" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#02040a]/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8" aria-label="Main navigation">
          <a href="#hero" onClick={(event) => scrollToSection(event, "#hero")} className="font-mono text-sm font-bold tracking-[0.28em] text-cyan-200">JERVIN</a>
          <div className="hidden gap-6 text-sm text-slate-300 md:flex">
            {['About', 'Skills', 'Projects', 'Video', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={(event) => scrollToSection(event, `#${item.toLowerCase()}`)} className="transition hover:text-cyan-200">{item}</a>
            ))}
          </div>
        </nav>
      </header>

      <section id="hero" className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center px-5 py-20 sm:px-8">
        <div className="absolute left-1/2 top-0 z-0 h-full w-screen -translate-x-1/2 overflow-hidden opacity-85 [mask-image:linear-gradient(to_bottom,black,black_74%,transparent)]">
          <FaultyTerminal
            scale={2}
            gridMul={[2, 1]}
            digitSize={1.25}
            timeScale={1.15}
            pause={false}
            scanlineIntensity={0.8}
            glitchAmount={0.9}
            flickerAmount={0.55}
            noiseAmp={0.8}
            chromaticAberration={0}
            dither={0}
            curvature={0.04}
            tint="#5fc2ff"
            mouseReact
            mouseStrength={0.35}
            pageLoadAnimation={false}
            brightness={0.58}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_32%_46%,rgba(2,4,10,0.04),rgba(2,4,10,0.72)_62%),linear-gradient(90deg,rgba(2,4,10,0.86),rgba(2,4,10,0.22)_48%,rgba(2,4,10,0.76))]" />
        </div>
        <div className="relative z-10 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}>
            <motion.h1
              className="group relative inline-block max-w-5xl cursor-default overflow-hidden bg-gradient-to-r from-white via-cyan-100 to-white bg-[length:200%_100%] bg-clip-text text-6xl font-black tracking-[-0.06em] text-transparent drop-shadow-[0_0_18px_rgba(34,211,238,0.14)] sm:text-8xl lg:text-9xl"
              whileHover={{
                y: -6,
                scale: 1.015,
                backgroundPosition: "100% 50%",
                filter: "drop-shadow(0 0 28px rgba(34, 211, 238, 0.38))",
              }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              Jervin Andoy
              <span className="absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-cyan-200 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-200/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </motion.h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">A 4th-year BS Information Systems student focused on web development, UI/UX, IT support, and video editing.</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#projects" onClick={(event) => scrollToSection(event, "#projects")} className="rounded-full bg-cyan-300 px-6 py-3 text-center font-bold text-slate-950 shadow-[0_0_34px_rgba(34,211,238,0.45)] transition hover:-translate-y-0.5 hover:bg-cyan-200">View Projects</a>
              <a href="#contact" onClick={(event) => scrollToSection(event, "#contact")} className="rounded-full border border-white/15 px-6 py-3 text-center font-bold text-white transition hover:-translate-y-0.5 hover:border-cyan-200 hover:text-cyan-100">Contact Jervin</a>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading eyebrow="About" title="Software track meets creative editing track." text="Jervin balances academic systems work, personal development projects, UI/UX curiosity, fitness discipline, and 3+ years of hobby-level freelance video editing." />
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading eyebrow="Skills" title="A practical stack for building, designing, and shipping." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {skills.map((group) => (
            <motion.div key={group.label} {...fadeUp} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-cyan-200/40 hover:bg-cyan-300/[0.06]">
              <h3 className="font-bold text-cyan-100">{group.label}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading eyebrow="Projects" title="Two lanes: web systems and interface work." text="Expandable-style cards summarize confirmed details first and leave unfinished information clearly marked." />
        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <motion.article key={project.title} {...fadeUp} className="group rounded-3xl border border-white/10 bg-slate-950/70 p-6 transition hover:-translate-y-1 hover:border-cyan-200/45 hover:shadow-[0_0_55px_rgba(34,211,238,0.12)]">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">{project.type}</p>
              <h3 className="mt-3 text-2xl font-bold text-white">{project.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{project.description}</p>
              <details className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 open:border-cyan-200/30">
                <summary className="cursor-pointer font-semibold text-cyan-100">Project details</summary>
                <p className="mt-3 text-sm leading-6 text-slate-300">{project.details}</p>
              </details>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => <span key={tag} className="rounded-full border border-cyan-200/20 px-3 py-1 text-xs text-cyan-100">{tag}</span>)}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="video" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading eyebrow="Video Editing" title="A visual board for edits, reels, and pacing studies." text="Current cards use colored placeholders and can be swapped with real thumbnails and video links once samples are ready." />
        <motion.div {...fadeUp} className="min-h-[1040px] overflow-hidden rounded-[2rem] bg-white/[0.03] p-3 sm:p-4">
          <Masonry
            items={videoItems}
            ease="power3.out"
            duration={1}
            stagger={0.08}
            animateFrom="bottom"
            scaleOnHover
            hoverScale={0.96}
            blurToFocus
            colorShiftOnHover
          />
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading eyebrow="Certifications" title="Learning signals and current credentials." />
        <motion.div {...fadeUp} className="grid justify-items-center gap-5">
          {certifications.map((certification) => (
            <a
              key={certification.title}
              href={certification.url}
              target="_blank"
              rel="noreferrer"
              className="group grid max-w-3xl justify-items-center gap-6 text-center transition hover:-translate-y-1 sm:grid-cols-[8rem_1fr] sm:items-center sm:justify-items-start sm:text-left"
              aria-label={`View ${certification.title} credential`}
            >
              <div className="grid h-32 w-32 place-items-center">
                {certification.badge ? (
                  <Image
                    src={certification.badge}
                    alt={`${certification.title} badge`}
                    width={128}
                    height={128}
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                  />
                ) : null}
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">{certification.status}</p>
                <h3 className="mt-3 text-2xl font-bold text-white">{certification.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{certification.issuer}</p>
                <p className="mt-5 text-sm font-semibold text-cyan-100 transition group-hover:text-cyan-200">View credential</p>
              </div>
            </a>
          ))}
        </motion.div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <motion.footer {...fadeUp} className="overflow-hidden border-t border-white/10 py-10">
          <div className="grid gap-10 md:grid-cols-[1.1fr_0.8fr_0.8fr] md:items-start">
            <div className="max-w-sm">
              <a href="#hero" onClick={(event) => scrollToSection(event, "#hero")} className="inline-block font-mono text-base font-bold uppercase tracking-[0.28em] text-cyan-200">Jervin Andoy</a>
              <p className="mt-4 text-sm leading-6 text-slate-400">BS Information Systems student focused on web development, UI/UX, IT support, and video editing.</p>
              <button type="button" className="mt-6 rounded-full border border-dashed border-cyan-200/45 px-5 py-2.5 text-sm font-bold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/10" aria-label="Resume download placeholder">Resume Coming Soon</button>
            </div>

            <nav aria-label="Footer navigation">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Explore</p>
              <div className="mt-4 grid gap-3 text-sm text-slate-300">
                {['About', 'Skills', 'Projects', 'Video'].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} onClick={(event) => scrollToSection(event, `#${item.toLowerCase()}`)} className="transition hover:text-cyan-200">{item}</a>
                ))}
              </div>
            </nav>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Connect</p>
              <div className="mt-4 flex gap-3">
              <a href="https://www.linkedin.com/in/jervin-andoy-078498283/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition hover:-translate-y-1 hover:border-cyan-200/60 hover:bg-cyan-300/10 hover:text-cyan-100">
                <LinkedInIcon />
              </a>
              <a href="https://github.com/Vynn-s" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition hover:-translate-y-1 hover:border-cyan-200/60 hover:bg-cyan-300/10 hover:text-cyan-100">
                <GitHubIcon />
              </a>
              <a href="mailto:andoyjervin1@gmail.com" aria-label="Email Jervin" className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition hover:-translate-y-1 hover:border-cyan-200/60 hover:bg-cyan-300/10 hover:text-cyan-100">
                <MailIcon />
              </a>
              </div>
              <a href="mailto:andoyjervin1@gmail.com" className="mt-5 inline-block text-sm text-slate-400 transition hover:text-cyan-200">andoyjervin1@gmail.com</a>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Jervin Andoy. All rights reserved.</p>
            <p>Built with Next.js and Tailwind CSS.</p>
          </div>
        </motion.footer>
      </section>
    </main>
  );
}
