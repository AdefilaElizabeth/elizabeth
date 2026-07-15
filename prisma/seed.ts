import { PrismaClient } from "../lib/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import path from "path";

// Prisma 7 sqlite adapter expects a configuration object with a url parameter
const dbUrl = "file:" + path.resolve(__dirname, "../dev.db");
const adapter = new PrismaBetterSqlite3({
  url: dbUrl,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding services...");
  
  const services = [
  {
    title: "Discovery Call",
    slug: "discovery-call",
    duration: 20,
    description: "A complimentary introductory call to discuss your business goals, challenges, and determine the best path forward.",
    price: 0,
    isActive: true,
  },
  {
    title: "Brand Positioning & Messaging Session",
    slug: "brand-positioning-messaging",
    duration: 90,
    description: "A collaborative strategy session to define your unique market positioning, messaging framework, founder story, and competitive advantage.",
    price: 500,
    isActive: true,
  },
  {
    title: "LinkedIn Personal Branding Consultation",
    slug: "linkedin-personal-branding",
    duration: 60,
    description: "An in-depth consultation to optimize your LinkedIn presence, establish thought leadership, and build a content strategy that attracts decision-makers.",
    price: 300,
    isActive: true,
  },
  {
    title: "Content Strategy & Editorial Planning",
    slug: "content-strategy-editorial",
    duration: 90,
    description: "A strategy workshop to develop your editorial calendar, long-form content plan, newsletter structure, and content repurposing workflow.",
    price: 400,
    isActive: true,
  },
  {
    title: "Content & Authority Audit",
    slug: "content-authority-audit",
    duration: 90,
    description: "A comprehensive review of your website, social channels, newsletters, and messaging with actionable recommendations for improving authority and trust.",
    price: 450,
    isActive: true,
  },
  {
    title: "Newsletter Writing Consultation",
    slug: "newsletter-writing",
    duration: 60,
    description: "A planning session to build a consistent newsletter strategy that nurtures your audience, increases engagement, and supports business growth.",
    price: 250,
    isActive: true,
  },
  {
    title: "Blog Writing Strategy Session",
    slug: "blog-writing",
    duration: 60,
    description: "A consultation focused on SEO-driven blog planning, keyword research, content structure, and creating articles that attract your ideal audience.",
    price: 250,
    isActive: true,
  },
  {
    title: "Client Attraction Systems Strategy",
    slug: "client-attraction-systems",
    duration: 90,
    description: "A strategic session to design your lead generation funnel, landing pages, email nurture sequence, and conversion journey for consistent client acquisition.",
    price: 500,
    isActive: true,
  },
];
 

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: service,
      create: service,
    });
  }

  console.log("Seeding completed successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
