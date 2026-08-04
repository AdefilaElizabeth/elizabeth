import type { Metadata } from "next";
import PrivacyClient from "./page-client";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for Elizabeth Adefila's website and consulting services.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function Page() {
  return <PrivacyClient />;
}
