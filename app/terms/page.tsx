import type { Metadata } from "next";
import TermsClient from "./page-client";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of service for Elizabeth Adefila's website and consulting services.",
  alternates: {
    canonical: "/terms",
  },
};

export default function Page() {
  return <TermsClient />;
}
