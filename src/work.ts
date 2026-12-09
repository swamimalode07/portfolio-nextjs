// Companies I've worked with. Each gets a page at /<slug>; the home page
// list that links to them is in components/work-list.tsx.

export type Work = {
  slug: string;
  name: string;
  role: string;
  /** Name turns this colour on hover. */
  color: string;
  logo: { src: string; bg: string; pad?: boolean };
  url?: string;
  shot?: { src: string; alt: string; width: number; height: number };
  intro: string;
  did: { title: string; text: string }[];
};

export const work: Work[] = [
  {
    slug: "linkme",
    name: "Linkme",
    role: "Founding design engineer",
    color: "#ec008c",
    logo: { src: "/work/linkme.png", bg: "linear-gradient(227deg, #ec008c 3.4%, #fc8b67 69.33%, #ffd46d 97.87%)" },
    url: "https://link.me",
    intro:
      "Linkme is where creators run everything from one page: links, posts, email and sales. I design and build the dashboard they use to do it.",
    did: [
      {
        title: "The dashboard",
        text: "Revamped the layout, sidebar, top bar and mobile navigation, so it feels like one product.",
      },
      {
        title: "First visits",
        text: "Animated intros that explain each page the first time you open it, plus a tour of the profile editor.",
      },
      {
        title: "Domains",
        text: "Claiming a .link domain or connecting your own, down to the DNS records.",
      },
      {
        title: "Making money",
        text: "The Make Money page, tips, and adding merch to a bag and buying it.",
      },
      {
        title: "The small things",
        text: "Notifications, toasts, empty states and the motion between them.",
      },
    ],
  },
  {
    slug: "cld9",
    name: "CLD-9",
    role: "Design engineer and full stack, contract",
    color: "#ff4b1f",
    logo: { src: "/work/cld9.svg", bg: "#1f1a18", pad: true },
    url: "https://www.cld9.ai",
    shot: { src: "/work/cld9.jpg", alt: "The CLD-9 home page", width: 1440, height: 900 },
    intro:
      "You answer a quiz, and CLD-9 makes a formula for your body. I worked on the part people touch, from the first question to managing the subscription.",
    did: [
      {
        title: "The quiz",
        text: "Designed and built it screen by screen: age, height, weight, diet, sleep. Rulers you drag, gauges that respond, haptics on mobile.",
      },
      {
        title: "Formula builder",
        text: "Rebuilt the custom builder as three steps, so people can pick ingredients and doses themselves.",
      },
      {
        title: "Product and landing pages",
        text: "Revamped the landing page, then built the product page: formula breakdown, evidence, dosage graphs and what to expect.",
      },
      {
        title: "Accounts",
        text: "Orders, addresses, and pausing, editing or cancelling a subscription.",
      },
      {
        title: "Nexus",
        text: "The site for CLD-9's compounding lab. The hero scrolls straight through the X in its own wordmark.",
      },
    ],
  },
  {
    slug: "databuddy",
    name: "Databuddy",
    role: "Design engineer, contract",
    color: "#b57ad0",
    logo: { src: "/work/databuddy.svg", bg: "#19191d", pad: true },
    url: "https://www.databuddy.cc",
    shot: { src: "/work/databuddy.jpg", alt: "The Databuddy home page", width: 1440, height: 900 },
    intro:
      "Databuddy is analytics for founders without a data team. I started on the landing page and worked my way into the product.",
    did: [
      {
        title: "Landing page revamp",
        text: "Navbar, hero and its gradient, trusted-by, FAQ, newsletter and footer. The bunny too.",
      },
      {
        title: "Web Vitals",
        text: "Reworked the gauge cards, and took the transitions out of the data table so it feels instant.",
      },
      {
        title: "Voice input",
        text: "Built talking to the AI agent: an orb in Databuddy's colours that grows with how loud you speak.",
      },
    ],
  },
  {
    slug: "conduit",
    name: "Conduit Commerce",
    role: "Intern",
    color: "#3f94ff",
    logo: { src: "/work/conduit.png", bg: "#ffffff" },
    intro: "My first internship, on the frontend of a wholesale commerce platform used by larger businesses.",
    did: [
      { title: "Interface", text: "Built responsive components with the engineering team, in Next.js and TypeScript." },
      { title: "Performance", text: "Helped make the platform faster across its pages." },
    ],
  },
  {
    slug: "mach5",
    name: "Mach5 Software",
    role: "Freelance",
    color: "#ff5c1c",
    logo: { src: "/work/mach5.png", bg: "#ff5c1c" },
    url: "https://mach5.io",
    shot: { src: "/work/mach5.jpg", alt: "The Mach5 site as I built it", width: 1600, height: 1090 },
    intro: "Mach5 had the design in Figma. I turned it into a fast, responsive website.",
    did: [
      { title: "Figma to site", text: "Built every page to match the design, on every screen size." },
      { title: "Search", text: "Meta tags, Open Graph, clean URLs, a sitemap and links that crawlers can follow." },
      { title: "Speed", text: "Lazy loading and WebP images throughout." },
    ],
  },
];
