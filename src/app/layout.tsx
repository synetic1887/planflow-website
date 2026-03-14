import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PlanFlow | Methode & Gewinnoptimierung",
  description:
    "PlanFlow - Ihre Unternehmensberatung für Lean Construction Management und Baustein-Prozessoptimierung. Wir optimieren Ihre Bauprozesse für maximale Effizienz und Gewinn.",
  keywords:
    "Lean Construction, Prozessoptimierung, Baumanagement, Unternehmensberatung, Gewinnoptimierung, PlanFlow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
