import type { Metadata } from "next";
import AboutClient from "./page-client";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Elizabeth Adefila — The Visibility Architect. Content strategist and brand storyteller helping founders and coaches build unforgettable brands.",
  alternates: {
    canonical: "/about",
  },
};

export default function Page() {
  return <AboutClient />;
}
