// All site content lives here.

export const NAME = "Jervin Andoy";
export const ROLE = "UI/UX designer and developer";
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
  lead: "I design interfaces,",
  emphasis: "then build them.",
};

export const INTRO =
  "I'm a 4th-year Information Systems student in the Philippines. Recent work includes a venue booking app for a cathedral, an offline logbook for a family business, and an iPhone app that suggests outfits. I also edit video.";

// Page description for search results and link previews on Home.
export const META_DESCRIPTION =
  "Jervin Andoy is a UI/UX designer and developer in the Philippines. Case studies of web and iPhone apps, plus video editing and motion design.";

export const ABOUT_INTRO = [
  "I'm Jervin, a designer and developer finishing a degree in Information Systems. Interfaces are the part of software I like most, so that's where my time tends to go, along with the code behind them.",
  "I've also edited video as a freelancer for 3+ years, and in 2026 I interned at KPO Outsourcing as a video editor and motion designer. Many of the ads I made there are animated app and website screens, so it feels close to the design work.",
  "I like learning by building, so each project tends to cover something new. Fitted is my Swift project and uses Apple's on-device model. LUV meant working out offline sync. CathedralFlow, our capstone, covered approvals, roles and audit logs.",
  "I usually start with a written spec and split it into milestones that each end with something usable. Anything that handles money, balances or sync gets unit tests.",
];

// Home proof strip. Real figures only; each counts up once on scroll. `value` is the number, `suffix` follows it.
export const PROOF: { value: number; decimals?: number; suffix?: string; label: string }[] = [
  { value: 32, label: "people piloted CathedralFlow" },
  { value: 4.48, decimals: 2, suffix: "/5", label: "average acceptance score in that pilot" },
  { value: 3, suffix: "+", label: "years editing video freelance" },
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
    role: "Video Editor and Motion Designer, Intern",
    company: "KPO Outsourcing",
    period: "Aug–Nov 2026",
    bullets: [
      "486-hour remote internship with a company based in Folkestone, United Kingdom",
      "Made motion design ads for What's On In Ibiza, What's On In Kent and JDL Deliveries",
      "Created a short AI-generated promo for Santa Ana Gin, and edited videos for Tarsier Gin, art.by.safari and a Rotary club's Filipino Jamboree",
    ],
    tags: ["After Effects", "Premiere Pro", "Figma", "ElevenLabs", "Kling", "Higgsfield", "Gemini"],
  },
  {
    role: "UI/UX Designer",
    company: "Mapúa Malayan Colleges Mindanao",
    period: "Volunteer",
    bullets: [
      "Designed the registrar module of a school system, in a student team recruited by a professor",
      "Worked closely with a senior on UI/UX and business process mapping",
    ],
    tags: ["UI/UX", "Design"],
  },
  {
    role: "Video Editor",
    company: "Freelance",
    period: "3+ years",
    bullets: ["Promo and brand ads for clients", "Spec ads for Spotify and Gemini"],
    tags: ["Short-form edits", "Motion pacing"],
  },
];

export const STACK: { category: string; items: string[] }[] = [
  { category: "Design", items: ["Figma", "User flows", "Wireframes", "Prototyping", "Responsive layouts"] },
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"] },
  { category: "iOS", items: ["Swift", "SwiftUI", "SwiftData", "WidgetKit"] },
  { category: "Backend", items: ["Node.js", "Express", "REST APIs", "Prisma", "Role-based access"] },
  { category: "Cloud and data", items: ["Supabase", "PostgreSQL", "AWS Cognito", "Vercel", "Render"] },
  { category: "Video", items: ["After Effects", "Premiere Pro", "ElevenLabs", "Kling", "Higgsfield", "Gemini"] },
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
// The first four show on Home. `poster` is a frame from the loop, and `preview` is a short silent loop (public/videos/) played on hover; YouTube's own player is too slow and shows its title bar. Examples:
//   { title: "Brand reel", client: "Acme", shape: "wide", youtube: "https://youtu.be/XXXXXXXXXXX" },
//   { title: "Short-form edit", client: "Acme", shape: "tall", file: "/videos/edit.mp4", poster: "/videos/edit.jpg" },
export type Video = { title: string; client: string; note?: string; shape: "wide" | "tall"; youtube?: string; file?: string; poster?: string; preview?: string };
export const VIDEOS: Video[] = [
  { title: "Brand ad", client: "JDL Deliveries", shape: "wide", youtube: "https://youtu.be/Fk4s_xkkWfk", note: "Follows one delivery, from picking the vehicle to signing for it.", poster: "/videos/jdl.jpg", preview: "/videos/jdl.mp4" },
  { title: "Promote With Us", client: "What's On In Ibiza", shape: "wide", youtube: "https://youtu.be/P0tFa_ctFcU", note: "Asks Ibiza venues whether people searching can find them.", poster: "/videos/woib-promote.jpg", preview: "/videos/woib-promote.mp4" },
  { title: "Spotify", client: "Spec ad concept", shape: "wide", youtube: "https://youtu.be/1HsOBgRECI4", note: "A song queue turns into a shared listening session.", poster: "/videos/spotify.jpg", preview: "/videos/spotify.mp4" },
  { title: "Gemini", client: "Spec ad concept", shape: "wide", youtube: "https://youtu.be/liKp933jCWY", note: "A document gets dropped into the prompt and analyzed.", poster: "/videos/gemini.jpg", preview: "/videos/gemini.mp4" },
  { title: "Partner with Us", client: "What's On In Kent", shape: "wide", youtube: "https://youtu.be/5hZzVrv09xI", note: "The same pitch, with Kent's searches, venues and colours.", poster: "/videos/woik-partner.jpg", preview: "/videos/woik-partner.mp4" },
  { title: "Download The App", client: "What's On In Ibiza", shape: "wide", youtube: "https://youtu.be/GcxWr1ndeoI", note: "A map, categories and notifications, ending on the store badges.", poster: "/videos/woib-app.jpg", preview: "/videos/woib-app.mp4" },
  { title: "Our App", client: "What's On In Kent", shape: "wide", youtube: "https://youtu.be/gGgSjMHS-dM", note: "The Kent version, with its own map and listings.", poster: "/videos/woik-app.jpg", preview: "/videos/woik-app.mp4" },
  { title: "Our Website", client: "What's On In Ibiza", shape: "wide", youtube: "https://youtu.be/GR0Qc3bKT_k", note: "A pile of open tabs collapses into one site.", poster: "/videos/woib-website.jpg", preview: "/videos/woib-website.mp4" },
  { title: "Our Website", client: "What's On In Kent", shape: "wide", youtube: "https://youtu.be/APjvGu5TOQ0", note: "The Kent version, with Dover Castle and other local venues.", poster: "/videos/woik-website.jpg", preview: "/videos/woik-website.mp4" },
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
    summary: "Venue booking and approvals for San Pedro Cathedral, Davao City",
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
    role: "Full-stack development and AWS integration, in a team of three",
    // From the final defense (32 participants at San Pedro Cathedral).
    outcomes: [
      "Piloted with 32 participants at the cathedral: volunteers, ministry leaders, parish staff and clergy",
      "ISO/IEC 25010: rated excellent on functional suitability, reliability, security and maintainability",
      "TAM: mean of 4.48 (strongly agree) on usefulness, ease of use and intention to use",
      "SUS: 53.44, an \"OK\" rating, which made navigation and interaction design the first thing to improve",
    ],
    details: [
      "Our capstone, built by a team of three: a web app for requesting the cathedral's venues. The booking form checks for conflicts as you fill it in, the parish office works through a queue of requests, and every action lands in an audit log.",
      "The decision assistant runs each request against the parish's rules, like notice, capacity and required signatures, and shows the result beside the request. It only advises. The approver still decides.",
    ],
    features: [
      "Four roles: Requester, Parish Secretary, Parish Priest and Admin",
      "Booking form that catches venue conflicts",
      "Decision assistant that checks each request against the parish's rules",
      "Audit log of every step",
      "Sign-in that started on AWS Cognito and later moved to Supabase Auth",
      "Calendar of venue availability",
    ],
    techStack: [
      { category: "Interface", items: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui"], host: "Vercel" },
      { category: "API", items: ["Node.js", "Express", "Prisma", "Zod"], host: "Render" },
      { category: "Identity and data", items: ["Supabase Auth", "Supabase PostgreSQL"] },
    ],
    flow: [
      { role: "Requester", action: "Picks a venue and time, then submits", state: "Submitted" },
      { role: "Secretary or Priest", action: "Checks the advice and decides", state: "Approved" },
      { role: "Admin", action: "Can trace every step in the audit log", state: "Logged" },
    ],
    // Captions restate the walkthrough note, `flow` and `features`; nothing new.
    story: [
      { image: "/projects/cathedralflow/new-request-conflict-check.jpg", role: "Requester", caption: "The booking form spots that Parish Hall is taken and suggests another time." },
      { image: "/projects/cathedralflow/requester-dashboard.jpg", role: "Requester", caption: "With a free slot picked, the request goes in and shows up on the requester's dashboard." },
      { image: "/projects/cathedralflow/approval-queue.jpg", role: "Secretary or Priest", caption: "The conflict check, the requester's history and anything missing sit next to the request." },
      { image: "/projects/cathedralflow/audit-log.jpg", role: "Admin", caption: "The audit log keeps every action, with who did it and when." },
    ],
    method: {
      name: "Design Science Research",
      note: "We built the system around a real problem, then evaluated it against that problem.",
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
    summary: "Offline-first logbook for a family's farm, tractor and trucking work",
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
      "Three small family businesses kept track of money by word of mouth, a notes app and paper logbooks. Cash on hand was a guess, and nobody could tell if a worker had been advanced more than they had earned. LUV is the installable phone app I built to take over from the paper.",
      "Entries read like a line in a notebook, save to the phone first and sync when there's signal. Balances are never stored. They're worked out from the entries, in whole centavos, so a person's total always matches their history.",
    ],
    features: [
      "Works offline; entries sync later and a dot marks what has not synced",
      "Large-key keypad and plain wording throughout",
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
    summary: "iPhone app that suggests outfits from your own closet",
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
      "You photograph your clothes and the phone cuts out the background. Pick a style, and Fitted suggests three outfits that suit the weather and skip what you wore recently. Lock a piece, shuffle the rest, then log what you end up wearing. The goal was to settle on an outfit in under 30 seconds.",
      "Plain rules put the outfits together, and Apple's on-device model picks among them and says why. If the model isn't available, the rules' own order stands. The closet lives on the phone and works offline with no account. Signing in is only for backup.",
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
  { slug: "group-event-scheduling", kind: "personal", title: "Group Event Scheduling System", summary: "A scheduling tool for group events", tag: "Software", soon: true },
  {
    slug: "rizal-digital-timeline",
    kind: "personal",
    title: "Rizal Digital Timeline",
    summary: "Interactive timeline of José Rizal's life",
    tag: "Academic web",
    client: { name: "Course assignment" },
    role: "Design and development, solo",
    images: ["/projects/rizal/timeline.jpg", "/projects/rizal/opening.jpg", "/projects/rizal/event-detail.jpg"],
    imageNote: "The timeline with its theme filters, the opening screen, and one event opened up.",
    href: "https://github.com/Vynn-s/Jose-Rizal-Interactive-Website",
    details: [
      "An assignment for my Life and Works of José Rizal course. It lays his life out as a timeline you can filter by theme, and each event opens to a longer account.",
      "It started as a Figma Make layout and runs on React and TypeScript. The whole timeline is driven by one data file.",
    ],
    techStack: [{ category: "Interface", items: ["React", "TypeScript", "Vite", "Tailwind CSS"], host: "Vercel" }],
  },
  {
    slug: "volunteer-ui-ux",
    kind: "personal",
    title: "Registrar Module, MMCM",
    summary: "UI/UX for the registrar side of a school system at Mapúa Malayan Colleges Mindanao",
    tag: "Volunteer design",
    client: { name: "Volunteer work" },
    role: "UI/UX designer, registrar module",
    details: [
      "One of our professors recruited a group of us to work on a system for Mapúa Malayan Colleges Mindanao. The team mixed seniors with students from Computer Science, Entertainment and Multimedia Computing, and Information Systems.",
      "My part was the UI/UX of the registrar module. I worked closely with a senior who handled both UI/UX and business process mapping.",
    ],
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

// Your picture on the About card. Save a square photo here and it replaces the J logo.
export const PORTRAIT_PATH = "/about/profile.jpg";

// About page photo stack: add photos to public/about/ as 1.jpg ... 5.jpg (4:5 portrait). Hidden until one exists.
export const ABOUT_PHOTOS: string[] = ["/about/1.jpg", "/about/2.jpg", "/about/3.jpg", "/about/4.jpg", "/about/5.jpg"];
