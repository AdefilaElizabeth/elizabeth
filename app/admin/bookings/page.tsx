import type { Metadata } from "next";
import AdminBookingsClient from "./page-client";

export const metadata: Metadata = {
  title: "Admin Bookings",
  robots: {
    index: false,
  },
  alternates: {
    canonical: "/admin/bookings",
  },
};

export default function Page() {
  return <AdminBookingsClient />;
}
