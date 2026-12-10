// All site content lives here.

export const NAME = "Jervin Andoy";
export const ROLE = "UI/UX and Web Developer";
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
  lead: "I design and build web systems that are",
  emphasis: "easy to use.",
};

export const INTRO =
  "A 4th-year BS Information Systems student focused on UI/UX, web development, IT support, and video editing.";

export const ABOUT_INTRO = [
  "I'm a 4th-year BS Information Systems student, balancing academic systems work with personal development projects.",
  "I care most about UI/UX: interface clarity, user flow, and visual structure. I also build for the web.",
  "I have 3+ years of hobby-level freelance video editing, and I keep up a fitness discipline.",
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
    bullets: ["Interface clarity, user flow, and visual structure"],
    tags: ["UI/UX", "Design"],
  },
  {
    role: "Video Editor",
    company: "Freelance, hobby-level",
    period: "3+ years",
    bullets: [],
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
// `preview` is a short silent loop (public/videos/previews/) played on hover; YouTube's own player is too slow and shows its title bar. Examples:
//   { title: "Brand reel", client: "Acme", shape: "wide", youtube: "https://youtu.be/XXXXXXXXXXX" },
//   { title: "Short-form edit", client: "Acme", shape: "tall", file: "/videos/edit.mp4", poster: "/videos/edit.jpg" },
export type Video = { title: string; client: string; shape: "wide" | "tall"; youtube?: string; file?: string; poster?: string; preview?: string };
export const VIDEOS: Video[] = [
  { title: "Promote With Us", client: "What's On In Ibiza", shape: "wide", youtube: "https://youtu.be/P0tFa_ctFcU", preview: "/videos/previews/woib-promote.mp4" },
  { title: "Partner with Us", client: "What's On In Kent", shape: "wide", youtube: "https://youtu.be/5hZzVrv09xI", preview: "/videos/previews/woik-partner.mp4" },
  { title: "Brand ad", client: "JDL Deliveries", shape: "wide", youtube: "https://youtu.be/Fk4s_xkkWfk", preview: "/videos/previews/jdl.mp4" },
  { title: "Gemini", client: "Spec ad concept", shape: "wide", youtube: "https://youtu.be/liKp933jCWY", preview: "/videos/previews/gemini.mp4" },
  { title: "Download The App", client: "What's On In Ibiza", shape: "wide", youtube: "https://youtu.be/GcxWr1ndeoI", preview: "/videos/previews/woib-app.mp4" },
  { title: "Our Website", client: "What's On In Ibiza", shape: "wide", youtube: "https://youtu.be/GR0Qc3bKT_k", preview: "/videos/previews/woib-website.mp4" },
  { title: "Our Website", client: "What's On In Kent", shape: "wide", youtube: "https://youtu.be/APjvGu5TOQ0", preview: "/videos/previews/woik-website.mp4" },
  { title: "Our App", client: "What's On In Kent", shape: "wide", youtube: "https://youtu.be/gGgSjMHS-dM", preview: "/videos/previews/woik-app.mp4" },
  { title: "Spotify", client: "Spec ad concept", shape: "wide", youtube: "https://youtu.be/1HsOBgRECI4", preview: "/videos/previews/spotify.mp4" },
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
};

export const PROJECTS: Project[] = [
  {
    slug: "cathedralflow",
    kind: "personal",
    title: "CathedralFlow",
    summary: "Workflow automation for San Pedro Cathedral, Davao City",
    tag: "Capstone",
    client: { name: "Capstone project" },
    // TO FILL IN, Jervin: put screenshots in public/projects/cathedralflow/ and list them in `images`
    // (a "Screens" carousel appears under the flow), set `role` to your part in the build, and add real
    // `outcomes` (for example your SUS score or TAM findings). Leave out anything you cannot back up.
    details: [
      "A governance-centered workflow automation system for San Pedro Cathedral, Davao City, built around role-based request processing and parish operations.",
      "Built using Design Science Research and evaluated with ISO/IEC 25010, SUS, and TAM.",
    ],
    features: ["Requester, Parish Secretary, and Admin roles"],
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
  { slug: "inventory-sales-system", kind: "personal", title: "Inventory / Sales System", summary: "Details coming soon", tag: "Software", soon: true },
  { slug: "group-event-scheduling", kind: "personal", title: "Group Event Scheduling System", summary: "Details coming soon", tag: "Software", soon: true },
  {
    slug: "rizal-digital-timeline",
    kind: "personal",
    title: "Rizal Digital Timeline",
    summary: "A web timeline for a Jose Rizal subject",
    tag: "Academic web",
    client: { name: "Academic project" },
    details: ["A web-based timeline project for a Jose Rizal subject, focused on presenting historical milestones in a clear digital format."],
  },
  {
    slug: "volunteer-ui-ux",
    kind: "personal",
    title: "Volunteer UI/UX Design Role",
    summary: "Interface clarity, user flow, and visual structure",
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
