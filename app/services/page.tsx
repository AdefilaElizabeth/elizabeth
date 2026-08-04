import type { Metadata } from "next";
import Script from "next/script";
import ServicesClient from "./page-client";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Strategic consulting services from Elizabeth Adefila — brand positioning, LinkedIn branding, content strategy, newsletter planning, and more.",
  alternates: {
    canonical: "/services",
  },
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Elizabeth Adefila — The Visibility Architect",
  url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/services`,
  description:
    "Content strategy and brand storytelling services for founders, coaches, and purpose-driven brands.",
  areaServed: "Worldwide",
  serviceType: [
    "Brand Positioning & Messaging",
    "LinkedIn Personal Branding",
    "Content Strategy & Editorial Planning",
    "Content & Authority Audit",
    "Newsletter Writing Consultation",
    "Blog Writing Strategy",
    "Client Attraction Systems",
  ],
};

export default function Page() {
  return (
    <>
      <Script
        id="json-ld-services"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <ServicesClient />
    </>
  );
}
