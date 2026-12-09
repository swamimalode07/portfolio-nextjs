import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import localFont from "next/font/local";
import { Dock } from "@/components/dock";
import { GitHubIcon, GlobeIcon, MailIcon, XIcon } from "@/components/icons";
import { profile, socials } from "@/content";
import "./globals.css";

// Allo by Josh Puckett — https://allo.joshpuckett.me (SIL OFL 1.1)
const allo = localFont({
  src: "../../node_modules/allo-font/fonts/webfonts/AlloVariable.woff2",
  variable: "--font-allo",
  weight: "100 900",
  display: "swap",
});

// Open Runde Semibold: the Rare UI wordmark, as set on rareui.com.
const runde = localFont({
  src: "../fonts/OpenRunde-Semibold.woff2",
  variable: "--font-runde",
  weight: "600",
  display: "swap",
});

// Display face for the name and section titles: a soft, slightly wonky
// serif that sits well beside the hand-printed doorway.
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const links = [
  { label: "X", href: socials.x, icon: XIcon },
  { label: "GitHub", href: socials.github, icon: GitHubIcon },
  { label: "Website", href: socials.website, icon: GlobeIcon },
  { label: "Email", href: `mailto:${profile.email}`, icon: MailIcon },
];

export const metadata: Metadata = {
  title: profile.name,
  description: `${profile.name}, ${profile.role}. Crafting design and iterating until everything feels right.`,
  icons: { icon: profile.avatar },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-theme is set before paint by the script below, so the server markup differs on purpose.
    <html
      lang="en"
      className={`${allo.variable} ${runde.variable} ${fraunces.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-dvh">
        {children}
        <Dock links={links} />
      </body>
    </html>
  );
}
