import type { Metadata } from "next";
import SuccessClient from "./page-client";

export const metadata: Metadata = {
  title: "Application Received",
  robots: {
    index: false,
  },
  alternates: {
    canonical: "/work-with-elizabeth/success",
  },
};

export default function Page() {
  return <SuccessClient />;
}
