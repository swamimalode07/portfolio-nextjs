import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { profile } from "@/content";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: profile.name,
  description: `${profile.name}, ${profile.role}. I design and ship software that works and feels right.`,
  icons: { icon: profile.avatar },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
