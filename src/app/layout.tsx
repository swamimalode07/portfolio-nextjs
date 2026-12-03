import type { Metadata } from "next";
import localFont from "next/font/local";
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
  description: `${profile.name}, ${profile.role}. I design and ship software that works and feels right.`,
  icons: { icon: profile.avatar },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${allo.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
