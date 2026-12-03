import type { Metadata } from "next";
import localFont from "next/font/local";
import { GlassRuntime } from "@/components/glass-runtime";
import { profile } from "@/content";
import "./globals.css";

// Allo by Josh Puckett — https://allo.joshpuckett.me (SIL OFL 1.1)
const allo = localFont({
  src: "../../node_modules/allo-font/fonts/webfonts/AlloVariable.woff2",
  variable: "--font-allo",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: profile.name,
  description: `${profile.name}, ${profile.role}. Crafting design and iterating until everything feels right.`,
  icons: { icon: profile.avatar },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-theme is set before paint by the script below, so the server markup differs on purpose.
    <html lang="en" className={`${allo.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-dvh">
        {children}
        <GlassRuntime />
      </body>
    </html>
  );
}
