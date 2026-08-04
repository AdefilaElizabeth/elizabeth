import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import Script from "next/script";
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

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Elizabeth Adefila | The Visibility Architect",
    template: "%s | Elizabeth Adefila",
  },
  description:
    "Content Strategist & Brand Storyteller helping founders, coaches, entrepreneurs and personal brands become impossible to ignore.",
  openGraph: {
    title: "Elizabeth Adefila | The Visibility Architect",
    description:
      "Content Strategist & Brand Storyteller helping founders, coaches, entrepreneurs and personal brands become impossible to ignore.",
    url: siteUrl,
    siteName: "Elizabeth Adefila",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/elizabeth.jpg",
        width: 1200,
        height: 630,
        alt: "Elizabeth Adefila — The Visibility Architect",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elizabeth Adefila | The Visibility Architect",
    description:
      "Content Strategist & Brand Storyteller helping founders, coaches, entrepreneurs and personal brands become impossible to ignore.",
    images: ["/elizabeth.jpg"],
  },
  icons: {
    icon: "/elizabeth.jpg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Elizabeth Adefila",
  url: siteUrl,
  jobTitle: "Content Strategist & Brand Storyteller",
  description:
    "The Visibility Architect — helping founders, coaches, and purpose-driven brands become impossible to ignore.",
  image: `${siteUrl}/elizabeth.jpg`,
  sameAs: [],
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
      <head>
        <Script
          id="json-ld-person"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-[#FCFBF8] text-[#111111] flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
