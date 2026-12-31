import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayoola Damisile | 2026 Builder Archive",
  description:
    "An honest, filterable 2026 engineering archive built from a 4GB RAM Android phone and e-library PCs in Akure, Nigeria, with Gemini 2.5 Flash Q&A.",
  openGraph: {
    title: "Ayoola Damisile | 2026 Builder Archive",
    description:
      "Verified 2026 milestones, real optimization commits, failures, and interactive Gemini 2.5 Flash Q&A.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="min-h-screen bg-[#09090b] text-zinc-100 font-sans antialiased selection:bg-amber-400/20 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
