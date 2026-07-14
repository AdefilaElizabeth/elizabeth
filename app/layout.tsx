import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elizabeth Adefila | The Visibility Architect",
  description: "Content Strategist & Brand Storyteller helping founders, coaches, entrepreneurs and personal brands become impossible to ignore.",
  openGraph: {
    title: "Elizabeth Adefila | The Visibility Architect",
    description: "I help founders, coaches and purpose-driven brands transform scattered ideas into compelling stories.",
    url: "https://elizabethadefila.com",
    siteName: "Elizabeth Adefila",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elizabeth Adefila | The Visibility Architect",
    description: "Content Strategist & Brand Storyteller helping founders, coaches, entrepreneurs and personal brands become impossible to ignore.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FCFBF8] text-[#111111] flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
