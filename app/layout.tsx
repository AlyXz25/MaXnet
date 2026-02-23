import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://maxnet.ai";

export const metadata: Metadata = {
  title: "MAXnet | AI Systems & Automation for Growing Businesses",
  description:
    "MAXnet builds AI automation systems that eliminate manual work — voice agents, CRM pipelines, workflow automation, and more. Currently onboarding founding partners.",
  keywords: [
    "AI automation",
    "workflow automation",
    "AI voice agents",
    "CRM automation",
    "lead qualification",
    "business automation",
    "MAXnet",
  ],
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "MAXnet | AI Systems & Automation for Growing Businesses",
    description:
      "We build automation infrastructure so growing businesses stop losing leads, time, and revenue to manual operations.",
    siteName: "MAXnet",
  },
  twitter: {
    card: "summary_large_image",
    title: "MAXnet | AI Systems & Automation",
    description:
      "AI automation systems for growing businesses. Voice agents, CRM pipelines, workflow automation, and more.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
