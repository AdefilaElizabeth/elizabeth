import type { Metadata } from "next";
import WorkWithElizabethClient from "./page-client";

export const metadata: Metadata = {
  title: "Work With Elizabeth",
  description:
    "Apply to work with Elizabeth Adefila. Choose from strategic consulting sessions on brand positioning, LinkedIn, content strategy, and more.",
  alternates: {
    canonical: "/work-with-elizabeth",
  },
};

export default function Page() {
  return <WorkWithElizabethClient />;
}
