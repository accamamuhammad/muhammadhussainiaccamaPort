import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Press_Start_2P } from "next/font/google";

import { site } from "@/lib/data";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
  weight: "variable",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const pressStart2P = Press_Start_2P({
  subsets: ["latin"],
  variable: "--font-press-start",
  weight: "400",
  display: "swap",
});

const siteUrl = "https://accama.dev"; // ← swap for your real domain

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Accama Muhammad | Full-Stack Developer",
    template: "%s | Accama Muhammad",
  },
  description:
    "Accama Muhammad is a Full-Stack Developer based in Abuja, Nigeria, building fast, scalable web applications with React, Next.js, and TypeScript.",
  keywords: [
    "Full-Stack Developer",
    "Full-Stack Developer Nigeria",
    "Full-Stack Developer Abuja",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
  ],
  authors: [{ name: "Accama Muhammad" }],
  creator: "Accama Muhammad",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Accama Muhammad | Full-Stack Developer",
    description:
      "Full-Stack Developer based in Abuja, Nigeria, building fast, scalable web applications with React, Next.js, and TypeScript.",
    siteName: "Accama Muhammad",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Accama Muhammad | Full-Stack Developer",
    description:
      "Full-Stack Developer based in Abuja, Nigeria, building fast, scalable web applications.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${jetbrainsMono.variable} ${pressStart2P.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
