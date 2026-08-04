import type { Metadata } from "next";
import ApplicationClient from "./page-client";

export const metadata: Metadata = {
  title: "Your Application",
  description:
    "Complete your application to work with Elizabeth Adefila. Share your goals and challenges for a tailored strategy session.",
  robots: {
    index: false,
  },
  alternates: {
    canonical: "/work-with-elizabeth/application",
  },
};

export default function Page() {
  return <ApplicationClient />;
}
