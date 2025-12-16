import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Prism — Intelligent AI Photo Sharing",
  description:
    "Prism is the tech-noir intelligent photo-sharing platform built for creators and teams. Secure, AI-enhanced workflows without compromise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-void-black">
      <body className={`${inter.variable} antialiased bg-void-black text-white`}>
        <div className="relative min-h-screen">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_55%)]" />
          {children}
        </div>
      </body>
    </html>
  );
}
