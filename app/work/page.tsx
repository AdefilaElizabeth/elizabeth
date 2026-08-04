import type { Metadata } from "next";
import WorkClient from "./page-client";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies and portfolio showcasing brand strategy, content marketing, and visibility transformations by Elizabeth Adefila.",
  alternates: {
    canonical: "/work",
  },
};

export default function Page() {
  return <WorkClient />;
}
