export const profile = {
  name: "Nikhil Pandey",
  role: "Frontend-heavy Full Stack Engineer",
  phone: "+91 7458974965",
  email: "pandeynikhil216@gmail.com",
  location: "Delhi, India",
  linkedin: "https://www.linkedin.com/in/nikhil-pandey-bb9749199",
  portfolio: "https://nikhil-ivory.vercel.app/",
  whatsappBase: "https://wa.me/917458974965"
};

export const stats = [
  ["2.5+", "years production experience"],
  ["80%", "HTTP request reduction delivered"],
  ["1.8s", "LCP achieved on critical flow"],
  ["30+", "reusable UI components built"]
] as const;

export const tech = ["Next.js 15", "React.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "RTK Query", "Node.js", "PostgreSQL", "MongoDB", "Redis", "Prisma", "Strapi CMS", "WebSocket", "AWS", "Docker", "Kubernetes", "Jest", "Playwright"];

export const services = [
  { title: "Business Websites that Convert", desc: "Premium landing pages, service websites and SEO-ready pages with WhatsApp/call CTAs, fast loading and mobile-first UI.", points: ["2-5 day launch", "Lead-focused copy", "Contact/booking flow"] },
  { title: "SaaS Dashboards & Admin Panels", desc: "Clean, scalable dashboards with auth, charts, filters, tables, billing-ready layouts and reusable component systems.", points: ["NextAuth/JWT", "Analytics UI", "Role-based UX"] },
  { title: "Performance & Migration", desc: "Move legacy PHP/React apps to modern Next.js architecture with SSR/SSG/ISR, caching, monitoring and Core Web Vitals fixes.", points: ["Lighthouse improvements", "Bundle optimization", "API caching"] },
  { title: "Full-Stack Product Builds", desc: "End-to-end MVPs with database, APIs, WebSockets, search, payments-ready architecture and deployment pipelines.", points: ["Node/Express", "Postgres/Mongo", "AWS/Vercel deploy"] }
];

export const caseStudies = [
  {
    slug: "finsbee-headless-cms",
    title: "Finsbee — Headless CMS & Product Surfaces",
    type: "Fintech / Production Work",
    metric: "35% Lighthouse score lift",
    desc: "Architected a Strapi + Next.js content platform and modular TypeScript component system to remove engineering dependency from content releases.",
    stack: ["Next.js App Router", "Strapi", "TypeScript", "Redis", "AWS", "Docker"],
    bullets: ["Reduced Time-to-First-Byte by 40% vs legacy SPA", "Integrated JWT auth with refresh token rotation", "CI/CD reduced release time from 45 min to under 8 min"],
    story: "The client needed faster content releases, stronger performance and a cleaner frontend architecture. I created a decoupled CMS workflow, implemented SSR/SSG rendering, added Redis caching and moved the deployment flow toward a reliable CI/CD process."
  },
  {
    slug: "dhwani-astro-migration",
    title: "Dhwani Astro — PHP to Next.js Migration",
    type: "Consumer Tech / Production Work",
    metric: "40% organic traffic growth",
    desc: "Led migration of a consumer platform from monolithic PHP to React + Next.js with performance budgets and a reusable UI library.",
    stack: ["React", "Next.js", "Redux Toolkit", "RTK Query", "WebSocket"],
    bullets: ["Cut Redux boilerplate by 60%", "Reduced HTTP requests by 80%", "Supported 500+ concurrent real-time sessions"],
    story: "The goal was to modernize a legacy consumer platform without breaking active user flows. I rebuilt critical screens in Next.js, optimized API patterns and created accessible components used across product verticals."
  },
  {
    slug: "writeai-saas-dashboard",
    title: "WriteAI — AI SaaS Dashboard",
    type: "AI Product Case Study",
    metric: "Real-time AI streaming UX",
    desc: "Built a content generation dashboard with Claude API streaming, auth, analytics and type-safe PostgreSQL data layer.",
    stack: ["Next.js 15", "Anthropic Claude API", "Prisma", "Neon", "Recharts", "NextAuth v5"],
    bullets: ["Token-by-token Server-Sent Events", "JWT sessions and protected routes", "Per-user usage tracking and content history"],
    story: "This project demonstrates an AI-first SaaS experience: streaming responses, secure dashboard pages and clean analytics so users can track usage and content history."
  },
  {
    slug: "rent-hyperlocal-marketplace",
    title: "Rent.com — Hyperlocal Marketplace",
    type: "Marketplace Case Study",
    metric: "<200ms real-time updates",
    desc: "Created a geo-radius services marketplace with contractor availability, booking flows, in-app call-connect and live job matching.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "MongoDB", "Redis", "WebSocket"],
    bullets: ["Debounced search with RTK Query cache", "Redis pub/sub for availability", "Search API reduced from ~1.2s to under 350ms"],
    story: "The marketplace needed fast search, real-time availability and a communication layer that protected phone numbers. I used RTK Query caching, WebSockets and Redis pub/sub for smooth updates."
  },
  {
    slug: "edumarket-project-exchange",
    title: "EduMarket — Academic Project Exchange",
    type: "Marketplace Case Study",
    metric: "91 Lighthouse score",
    desc: "Designed SSR landing pages and interactive listing flows for a project buying/selling marketplace with real-time bid notifications.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "RTK Query", "WebSocket", "ISR"],
    bullets: ["SEO landing pages with SSR", "Real-time purchase and bid updates", "Initial bundle size reduced by 35%"],
    story: "EduMarket focused on SEO visibility and real-time project activity. I combined SSR pages, ISR listing updates and WebSocket notifications for active marketplace behavior."
  }
];

export const testimonials = [
  { name: "Product Lead", company: "Fintech Team", quote: "Nikhil thinks beyond screens. He improved the frontend architecture and made releases significantly smoother.", result: "Faster content workflow" },
  { name: "Founder", company: "Consumer Platform", quote: "The migration was handled with strong performance focus and clear communication throughout delivery.", result: "Better Core Web Vitals" },
  { name: "Startup Client", company: "AI Dashboard", quote: "Clean UI, fast responses and a dashboard that felt production-ready from the first demo.", result: "Launch-ready MVP" }
];

// export const packages = [
//   { name: "Launch Website", price: "₹15k–₹25k", slug: "launch-website", desc: "For local businesses that need trust + WhatsApp enquiries fast.", features: ["1-5 pages", "Mobile responsive", "WhatsApp/call CTA", "SEO basics", "2-5 day delivery"] },
//   { name: "Growth Web App", price: "₹35k–₹80k", slug: "growth-web-app", desc: "For startups or teams that need dashboards, auth and backend flows.", features: ["Next.js app", "Auth + database", "Dashboard UI", "API integration", "Deploy support"], },
//   { name: "Performance Sprint", price: "₹20k–₹60k", slug: "performance-sprint", desc: "For existing websites that feel slow, old or low-converting.", features: ["Core Web Vitals audit", "Bundle/API optimization", "Migration plan", "SEO fixes", "Before/after report"] }
// ];

export const packages = [
  {
    name: "Launch Website",
    price: "₹15k–₹25k",
    slug: "launch-website",
    highlighted: false,
    desc: "For local businesses that need trust + WhatsApp enquiries fast.",
    features: [
      "1-5 pages",
      "Mobile responsive",
      "WhatsApp/call CTA",
      "SEO basics",
      "2-5 day delivery"
    ]
  },
  {
    name: "Growth Web App",
    price: "₹35k–₹80k",
    slug: "growth-web-app",
    highlighted: false,
    desc: "For startups or teams that need dashboards, auth and backend flows.",
    features: [
      "Next.js app",
      "Auth + database",
      "Dashboard UI",
      "API integration",
      "Deploy support"
    ]
  },
  {
    name: "Performance Sprint",
    price: "₹20k–₹60k",
    slug: "performance-sprint",
    highlighted: false,
    desc: "For existing websites that feel slow, old or low-converting.",
    features: [
      "Core Web Vitals audit",
      "Bundle/API optimization",
      "Migration plan",
      "SEO fixes",
      "Before/after report"
    ]
  }
];

export const process = [
  ["01", "Audit & Scope", "I review your business, users, competitors and conversion goal before writing a clear scope."],
  ["02", "Design Preview", "You receive a high-quality first screen/wireframe direction so you can approve the visual language quickly."],
  ["03", "Build & Integrate", "I build responsive pages, APIs, forms, auth, dashboards or automations with clean reusable code."],
  ["04", "Launch & Handover", "Final testing, deployment, analytics/SEO basics, handover video and 7-day support window."]
] as const;

export function whatsappForPackage(packageName?: string) {
  const text = packageName
    ? `Hi Nikhil, I saw your portfolio and want to discuss the ${packageName} package.`
    : "Hi Nikhil, I saw your portfolio and want to discuss a website or web app project.";
  return `${profile.whatsappBase}?text=${encodeURIComponent(text)}`;
}
