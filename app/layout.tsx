import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { getProfile } from "@/lib/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export function generateMetadata(): Metadata {
  const profile = getProfile();
  const title = `${profile.name} — ${profile.tagline}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: profile.bio,
    openGraph: {
      title,
      description: profile.bio,
      url: SITE_URL,
      siteName: profile.brand || profile.name,
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description: profile.bio,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-canvas font-sans text-body-md text-ink-secondary antialiased">
        <a
          href="#main"
          className="sr-only z-[100] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-button-md focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
