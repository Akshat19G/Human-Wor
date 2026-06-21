import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HumanWor - Make AI sound human",
  description:
    "HumanWor humanizes AI-generated text with real-time pattern detection, natural rewriting, and context preservation.",
  keywords: [
    "AI humanizer",
    "humanize text",
    "AI writing",
    "rewrite AI text",
    "HumanWor"
  ],
  openGraph: {
    title: "HumanWor",
    description: "Make AI sound human.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
