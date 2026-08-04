import type { Metadata } from "next";
import JournalClient from "./page-client";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Insights on brand storytelling, content strategy, LinkedIn branding, and visibility from Elizabeth Adefila.",
  alternates: {
    canonical: "/journal",
  },
};

export default function Page() {
  return <JournalClient />;
}
