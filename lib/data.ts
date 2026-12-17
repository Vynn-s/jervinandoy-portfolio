// All site content lives here.

export const NAME = "Jervin Andoy";
export const ROLE = "UI/UX designer and web developer";
export const LOCATION = "Philippines";
export const TIMEZONE = "GMT+8";
export const EMAIL = "andoyjervin1@gmail.com";

// Extra ways to reach you. Each appears in the contact pop-up once filled in. The repository is public.
export const MESSENGER_URL: string = ""; // e.g. "https://m.me/your.username"
export const PHONE: string = ""; // e.g. "+63 900 000 0000"
// Save your résumé at public/resume.pdf and the download button appears by itself.
export const RESUME_PATH = "/resume.pdf";

export const GITHUB_USERNAME = "Vynn-s";
export const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;

// The home headline. `emphasis` renders in the accent colour.
export const HEADLINE = {
  lead: "UI/UX designer building software that",
  emphasis: "non-technical people can use.",
};

export const INTRO =
  "I design interfaces and build them in React and Next.js, like an approval workflow for San Pedro Cathedral and an offline logbook for a family business. I also handle IT support and edit video for clients.";

export const ABOUT_INTRO = [
  "I design for people who don't think of themselves as tech users: parish volunteers and clergy on CathedralFlow, and a family running three small businesses on LUV, which replaced their paper logbook.",
  "I start from a written spec, split the build into milestones that each end with something usable, and put unit tests on the logic that handles money, balances and sync.",
  "I've edited video for clients as a freelancer for 3+ years, mostly promo and brand ads. I'm also a 4th-year BS Information Systems student.",
];

// Home proof strip. Real figures only; each counts up once on scroll. `value` is the number, `suffix` follows it.
export const PROOF: { value: number; decimals?: number; suffix?: string; label: string }[] = [
  { value: 32, label: "people piloted CathedralFlow" },
  { value: 4.48, decimals: 2, suffix: "/5", label: "mean acceptance score (TAM), CathedralFlow pilot" },
  { value: 3, suffix: "+", label: "years editing video for clients" },
];

export type WorkEntry = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  tags: string[];
};

export const WORK: WorkEntry[] = [
  {
    role: "UI/UX Designer",
    company: "Volunteer",
    period: "",
    bullets: ["Shaping how screens are laid out and how people move through them"],
    tags: ["UI/UX", "Design"],
  },
  {
    role: "Video Editor",
    company: "Freelance",
    period: "3+ years",
    bullets: ["Promo and brand ads for clients, plus spec ad concepts"],
    tags: ["Short-form edits", "Motion pacing"],
  },
];

export const STACK: { category: string; items: string[] }[] = [
  { category: "Design", items: ["UI/UX", "Wireframes", "Prototyping", "Responsive layouts"] },
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"] },
  { category: "Backend", items: ["Node.js", "Express", "REST APIs", "Role-based access"] },
  { category: "Cloud / DB", items: ["AWS Cognito", "Supabase", "PostgreSQL", "Vercel", "Render"] },
  { category: "Video", items: ["Freelance editing", "Short-form edits", "Motion pacing"] },
];

export const CERTIFICATIONS = [
  {
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services Training and Certification",
    badge: "https://images.credly.com/images/4d4693bb-530e-4bca-9327-de07f3aa2348/image.png",
    url: "https://www.credly.com/org/amazon-web-services/badge/aws-certified-ai-practitioner",
  },
];

// Video & motion gallery. While this list is empty the Video page shows a "samples on request" panel.
// Give each video EITHER a YouTube link OR a file placed in public/videos/. `client` groups the filters.
// `preview` is a short silent loop (public/videos/) played on hover; YouTube's own player is too slow and shows its title bar. Examples:
//   { title: "Brand reel", client: "Acme", shape: "wide", youtube: "https://youtu.be/XXXXXXXXXXX" },
//   { title: "Short-form edit", client: "Acme", shape: "tall", file: "/videos/edit.mp4", poster: "/videos/edit.jpg" },
export type Video = { title: string; client: string; shape: "wide" | "tall"; youtube?: string; file?: string; poster?: string; preview?: string };
export const VIDEOS: Video[] = [
  { title: "Promote With Us", client: "What's On In Ibiza", shape: "wide", youtube: "https://youtu.be/P0tFa_ctFcU", preview: "/videos/woib-promote.mp4" },
  { title: "Partner with Us", client: "What's On In Kent", shape: "wide", youtube: "https://youtu.be/5hZzVrv09xI", preview: "/videos/woik-partner.mp4" },
  { title: "Brand ad", client: "JDL Deliveries", shape: "wide", youtube: "https://youtu.be/Fk4s_xkkWfk", preview: "/videos/jdl.mp4" },
  { title: "Gemini", client: "Spec ad concept", shape: "wide", youtube: "https://youtu.be/liKp933jCWY", preview: "/videos/gemini.mp4" },
  { title: "Download The App", client: "What's On In Ibiza", shape: "wide", youtube: "https://youtu.be/GcxWr1ndeoI", preview: "/videos/woib-app.mp4" },
  { title: "Our Website", client: "What's On In Ibiza", shape: "wide", youtube: "https://youtu.be/GR0Qc3bKT_k", preview: "/videos/woib-website.mp4" },
  { title: "Our Website", client: "What's On In Kent", shape: "wide", youtube: "https://youtu.be/APjvGu5TOQ0", preview: "/videos/woik-website.mp4" },
  { title: "Our App", client: "What's On In Kent", shape: "wide", youtube: "https://youtu.be/gGgSjMHS-dM", preview: "/videos/woik-app.mp4" },
  { title: "Spotify", client: "Spec ad concept", shape: "wide", youtube: "https://youtu.be/1HsOBgRECI4", preview: "/videos/spotify.mp4" },
];

export type LinkItem = { label: string; href: string; detail?: string; icon: IconName };
export type IconName =
  | "tiktok" | "instagram" | "facebook" | "x" | "threads" | "discord" | "linkedin" | "github" | "mail" | "phone";

// Shown on About, Links and in the footer. Fill in your address, then remove the // in front:
export const SOCIAL_LINKS: LinkItem[] = [
  // { label: "Instagram", href: "https://www.instagram.com/yourname/", detail: "@yourname", icon: "instagram" },
  // { label: "Facebook", href: "https://www.facebook.com/yourname", detail: "Your Name", icon: "facebook" },
];
export const COMMUNITY_LINKS: LinkItem[] = [];

export const WORK_LINKS: LinkItem[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jervin-andoy-078498283/", icon: "linkedin", detail: NAME },
  { label: "GitHub", href: GITHUB_URL, icon: "github", detail: `@${GITHUB_USERNAME}` },
  { label: "Email", href: `mailto:${EMAIL}`, icon: "mail", detail: EMAIL },
];

export type ProjectKind = "client" | "personal";

export type Project = {
  slug: string;
  kind: ProjectKind;
  title: string;
  summary: string;
  tag?: string;
  soon?: boolean; // shows a "Soon" pill after the title in lists
  badge?: { label: string; tip?: string };
  href?: string;
  images?: string[]; // first image is the list thumbnail; all of them fill the detail carousel
  imageNote?: string;
  video?: { src: string; poster?: string; note?: string }; // a short walkthrough, shown under the screens
  client?: { name: string; label?: string; href?: string; avatarSrc?: string };
  details?: string[];
  features?: string[];
  highlights?: string[];
  techStack?: { category: string; items: string[]; host?: string }[];
  // Case-study fields. Every section below appears on the project page only once it is filled in.
  role?: string; // your part in it, e.g. "UI/UX design and front-end build"
  outcomes?: string[]; // real results only, e.g. evaluation scores or what changed for the users
  method?: { name: string; note: string; lenses?: { name: string; asks: string; measures: string }[] };
  flow?: { role: string; action: string; state: string }[]; // how one request moves between roles
  story?: { image: string; role: string; caption: string }[]; // Home's pinned scroll sequence; `role` matches a `flow` role
};

export const PROJECTS: Project[] = [
  {
    slug: "cathedralflow",
    kind: "personal",
    title: "CathedralFlow",
    summary: "Request and approval workflow for San Pedro Cathedral, Davao City",
    tag: "Capstone",
    client: { name: "Capstone project" },
    images: [
      "/projects/cathedralflow/requester-dashboard.jpg",
      "/projects/cathedralflow/new-request-conflict-check.jpg",
      "/projects/cathedralflow/approval-queue.jpg",
      "/projects/cathedralflow/admin-dashboard.jpg",
      "/projects/cathedralflow/audit-log.jpg",
      "/projects/cathedralflow/venue-availability.jpg",
    ],
    imageNote: "The requester dashboard, the booking form catching a venue conflict, the secretary's approval queue, the admin dashboard, the audit log, and venue availability. Shown with sample requests and fictional names.",
    video: {
      src: "/projects/cathedralflow/walkthrough.mp4",
      poster: "/projects/cathedralflow/walkthrough-poster.jpg",
      note: "A stepped walkthrough built from screenshots: a requester books Parish Hall and gets a conflict warning, picks a free slot and submits, the secretary checks the decision assistant and approves, and the audit log records both steps.",
    },
    role: "Full-stack developer and AWS integration, in a team of three",
    // From the final defense (32 participants at San Pedro Cathedral).
    outcomes: [
      "Piloted with 32 participants at the cathedral: volunteers, ministry leaders, parish staff and clergy",
      "ISO/IEC 25010: rated excellent on functional suitability, reliability, security and maintainability",
      "TAM: mean of 4.48 (strongly agree) on usefulness, ease of use and intention to use",
      "SUS: 53.44, an \"OK\" rating, which made navigation and interaction design the first thing to improve",
    ],
    details: [
      "A workflow automation system for San Pedro Cathedral, Davao City. Requests move through role-based review, from requester to Parish Secretary to Admin.",
      "Built with Design Science Research and evaluated on software quality (ISO/IEC 25010), usability (SUS), and acceptance (TAM).",
    ],
    features: [
      "Three roles: Requester, Parish Secretary and Admin",
      "Booking form that catches venue conflicts",
      "Decision assistant for the secretary",
      "Audit log of every step",
      "Venue availability view",
    ],
    techStack: [
      { category: "Interface", items: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui"], host: "Vercel" },
      { category: "API", items: ["Node.js", "Express"], host: "Render" },
      { category: "Identity and data", items: ["AWS Cognito", "Supabase PostgreSQL"] },
    ],
    flow: [
      { role: "Requester", action: "Submits a request", state: "Submitted" },
      { role: "Parish Secretary", action: "Reviews the details", state: "In review" },
      { role: "Admin", action: "Gives final approval", state: "Approved" },
    ],
    // Captions restate the walkthrough note, `flow` and `features`; nothing new.
    story: [
      { image: "/projects/cathedralflow/new-request-conflict-check.jpg", role: "Requester", caption: "Books Parish Hall and gets a conflict warning. The booking form catches venue conflicts." },
      { image: "/projects/cathedralflow/requester-dashboard.jpg", role: "Requester", caption: "Picks a free slot and submits. The request is now Submitted." },
      { image: "/projects/cathedralflow/approval-queue.jpg", role: "Parish Secretary", caption: "Reviews the details in the approval queue, checks the decision assistant and approves." },
      { image: "/projects/cathedralflow/audit-log.jpg", role: "Admin", caption: "Gives final approval, and the audit log records every step." },
    ],
    method: {
      name: "Design Science Research",
      note: "A research method for building an artifact that answers a real problem, then evaluating that artifact against the problem it was made for.",
      lenses: [
        { name: "ISO/IEC 25010", asks: "Is it well built?", measures: "The international model of software product quality: functional suitability, reliability, security, maintainability and related characteristics." },
        { name: "SUS", asks: "Is it easy to use?", measures: "The System Usability Scale, a ten-item questionnaire that gives a standard, comparable read on perceived usability." },
        { name: "TAM", asks: "Will people adopt it?", measures: "The Technology Acceptance Model, which looks at perceived usefulness and perceived ease of use to explain whether people take up a system." },
      ],
    },
  },
  {
    slug: "family-business-hub",
    kind: "client",
    title: "LUV",
    summary: "Offline-first logbook for a family farm and trucking business",
    tag: "Offline-first PWA",
    client: { name: "Family business", label: "Farming, tractor and trucking" },
    images: [
      "/projects/family-business-hub/home-people-farms.jpg",
      "/projects/family-business-hub/advance-keypad-settle.jpg",
      "/projects/family-business-hub/work-log-void-history.jpg",
      "/projects/family-business-hub/settled-tab-void-sheet.jpg",
    ],
    imageNote: "Home, balances, the big-key keypad, settling a tab, logging work, the day log, and voiding with a reason. Names and amounts are sample data, not the family's records.",
    video: {
      src: "/projects/family-business-hub/walkthrough.mp4",
      poster: "/projects/family-business-hub/walkthrough-poster.jpg",
      note: "A stepped walkthrough built from screenshots: a person's tab, a cash advance on the keypad, the balance updating, settling up, then the day log and a voided entry. Sample data.",
    },
    role: "Requirements, UI design, offline sync, database and deployment",
    details: [
      "LUV is an installable phone app that replaces the paper logbook for a family running three small businesses: farming, tractor services and trucking. Entries read like a line in a notebook, save on the phone first, and sync to a shared database when there is signal.",
      "Money used to be tracked by word of mouth, a notes app and paper logbooks. Cash on hand was a guess, and nobody could tell if a worker had been advanced more than they had earned. LUV turns each log line into a per-person balance.",
    ],
    features: [
      "Works offline; entries sync later and a dot marks what has not synced",
      "Big-key keypad and plain-language screens for a non-technical user",
      "Per-person Earned, Advanced and Balance, red when over-advanced",
      "Settle a person fully or partly; a new tab starts after each settlement",
      "Edit history, and voiding with a reason instead of deleting",
      "Receipt photos shrunk on the phone and uploaded when there is signal",
    ],
    techStack: [
      { category: "Interface", items: ["React", "TypeScript", "Vite", "Tailwind CSS", "PWA"], host: "Cloudflare Pages" },
      { category: "Offline and sync", items: ["Dexie (IndexedDB)", "Outbox sync engine"] },
      { category: "Backend", items: ["Supabase Postgres", "Auth", "Storage", "Realtime", "Row-level security"] },
      { category: "Testing", items: ["node:test", "PGlite", "fake-indexeddb"] },
    ],
    flow: [
      { role: "Owner (offline)", action: "Logs a cash advance for a worker", state: "Saved locally" },
      { role: "Sync engine", action: "Pushes the queued change when signal returns", state: "Synced" },
      { role: "Second owner", action: "Sees the entry and the worker's balance update", state: "Balance updated" },
      { role: "Owner", action: "Logs work done at the worker's rate, then settles the tab", state: "Settled" },
    ],
    method: {
      name: "Versioned requirements, phased build",
      note: "A written requirements doc with numbered user stories drives a phased build plan, with unit tests on the money, balance, entry and sync logic. Built in phases and still in progress.",
    },
  },
  {
    slug: "fitted",
    kind: "personal",
    title: "Fitted",
    summary: "iPhone app that builds three weather-aware outfits from your closet",
    tag: "iOS app",
    href: "https://github.com/Vynn-s/fitted",
    client: { name: "Personal project" },
    images: ["/projects/fitted/today-and-stats.jpg", "/projects/fitted/build-and-saved.jpg", "/projects/fitted/plan-and-edit.jpg"],
    imageNote: "Today, Stats, building and saving an outfit, planning the week, and editing an item. Running in the iOS Simulator.",
    video: {
      src: "/projects/fitted/walkthrough.mp4",
      poster: "/projects/fitted/walkthrough-poster.jpg",
      note: "A screen recording from the iOS Simulator: Today's outfit, planning the week, building an outfit by hand, and the saved outfits.",
    },
    role: "Product design and iOS build",
    details: [
      "Fitted is a native iPhone app. Photograph your clothes and the phone removes the background. On the Today tab, pick a style and get three outfits that suit the weather and skip what you wore recently. Lock the pieces you like, shuffle the rest, then log what you wore.",
      "Choosing an outfit every morning wastes time. The goal: land on one in under 30 seconds, from clothes you already own. The closet lives on the phone and works offline with no account. Optional email sign-in backs it up for a new phone.",
    ],
    features: [
      "On-device background removal and color detection for each item",
      "Three weather-aware outfits per style, skipping recently worn pieces",
      "Lock and shuffle, build outfits by hand, wear history",
      "Cost per wear, closet stats, and a wishlist with a budget",
      "Home Screen widget and a Share sheet extension",
      "Plan the week, or plan a trip with a packing list",
    ],
    techStack: [
      { category: "App", items: ["SwiftUI", "SwiftData", "Swift Charts", "WidgetKit", "Share extension"] },
      { category: "On-device", items: ["Vision", "Core Image", "Foundation Models", "Swift Testing"] },
      { category: "Weather", items: ["Open-Meteo API"] },
      { category: "Backup", items: ["Supabase Auth", "Postgres with row-level security", "Storage"], host: "Supabase" },
    ],
    flow: [
      { role: "User", action: "Photographs a clothing item", state: "Cut-out saved" },
      { role: "Share extension", action: "Saves a photo or store link from Safari or Photos", state: "In inbox" },
      { role: "User", action: "Picks a style on Today, locks and shuffles", state: "3 outfits" },
      { role: "User", action: "Taps Wearing This", state: "Logged" },
      { role: "Supabase", action: "Backs up the closet and photos when signed in", state: "Synced" },
    ],
    method: {
      name: "Spec first, built in milestones",
      note: "A written spec set the scope and what to cut. The plan split the work into numbered milestones, each ending with something usable on the phone and a stated \"done when\" check, shipped one branch and pull request at a time.",
    },
  },
  { slug: "inventory-sales-system", kind: "personal", title: "Inventory / Sales System", summary: "Details coming soon", tag: "Software", soon: true },
  { slug: "group-event-scheduling", kind: "personal", title: "Group Event Scheduling System", summary: "Details coming soon", tag: "Software", soon: true },
  {
    slug: "rizal-digital-timeline",
    kind: "personal",
    title: "Rizal Digital Timeline",
    summary: "Web timeline of Jose Rizal's historical milestones",
    tag: "Academic web",
    client: { name: "Academic project" },
    details: ["An academic web project for a Jose Rizal subject. It lays out historical milestones as a clear digital timeline."],
  },
  {
    slug: "volunteer-ui-ux",
    kind: "personal",
    title: "Volunteer UI/UX Design Role",
    summary: "Volunteer design contribution",
    tag: "Design",
    client: { name: "Design contribution" },
    details: ["Volunteer design contribution focused on interface clarity, user flow, and visual structure."],
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

// About page photo stack: add photos to public/about/ as 1.jpg ... 5.jpg (4:5 portrait). Hidden until one exists.
export const ABOUT_PHOTOS: string[] = ["/about/1.jpg", "/about/2.jpg", "/about/3.jpg", "/about/4.jpg", "/about/5.jpg"];
