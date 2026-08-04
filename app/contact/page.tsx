import type { Metadata } from "next";
import ContactClient from "./page-client";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Elizabeth Adefila for brand strategy, content consulting, and visibility partnerships.",
  alternates: {
    canonical: "/contact",
  },
};

export default function Page() {
  return <ContactClient />;
}
