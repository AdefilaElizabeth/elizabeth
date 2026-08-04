"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, Filter, RefreshCw, ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Application {
  id: string;
  fullName: string;
  email: string;
  company?: string;
  industry?: string;
  country?: string;
  biggestChallenge: string;
  businessGoals: string;
  bookingReference: string;
  status: string;
  createdAt: string;
  selectedService: { title: string };
  bookingSession?: {
    status: string;
    meetingDate?: string;
    meetingTime?: string;
    timezone?: string;
  } | null;
}

const STATUS_OPTIONS = ["", "PENDING", "BOOKED", "COMPLETED", "REJECTED"];

const statusConfig: Record<
  string,
  { label: string; bg: string; text: string }
> = {
  PENDING: { label: "Pending", bg: "bg-[#C8A45C]/10", text: "text-[#C8A45C]" },
  BOOKED: { label: "Booked", bg: "bg-[#C46B48]/10", text: "text-[#C46B48]" },
  COMPLETED: {
    label: "Completed",
    bg: "bg-green-100",
    text: "text-green-700",
  },
  REJECTED: { label: "Rejected", bg: "bg-red-100", text: "text-red-600" },
};

export default function AdminPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState<Application | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);

  const limit = 10;

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
        search,
        status,
      });
      const res = await fetch(`/api/admin/applications?${params}`);
      const data = await res.json();
      setApplications(data.applications ?? []);
      setTotal(data.total ?? 0);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, [page, search, status]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const updateStatus = async (id: string, newStatus: string) => {
    setUpdating(id);
    try {
      await fetch(`/api/admin/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      fetchApplications();
      if (selected?.id === id)
        setSelected((s) => s && { ...s, status: newStatus });
    } finally {
      setUpdating(null);
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F5F4F0] min-h-screen">
        {/* HEADER */}
        <div className="border-b border-[#EBEAE5] bg-[#FCFBF8] py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
              Admin
            </span>
            <h1 className="mt-2 text-4xl md:text-5xl font-serif text-[#111111]">
              Booking Applications
            </h1>
            <p className="mt-3 text-sm text-[#5F6368]">
              {total} application{total !== 1 ? "s" : ""} total
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-10">
          {/* SEARCH & FILTER */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#5F6368]" />
              <input
                type="search"
                placeholder="Search by name, email, or reference..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-9 pr-4 py-3 bg-[#FCFBF8] border border-[#EBEAE5] text-sm text-[#111111] placeholder:text-[#5F6368]/60 focus:outline-none focus:border-[#C46B48] transition-colors"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#5F6368]" />
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
                className="pl-9 pr-8 py-3 bg-[#FCFBF8] border border-[#EBEAE5] text-sm text-[#111111] focus:outline-none focus:border-[#C46B48] transition-colors appearance-none"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s === "" ? "All Statuses" : s}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={fetchApplications}
              className="inline-flex items-center gap-2 px-4 py-3 border border-[#EBEAE5] bg-[#FCFBF8] text-xs uppercase tracking-widest text-[#5F6368] hover:text-[#111111] hover:border-[#111111] transition-all"
            >
              <RefreshCw className="size-3.5" />
              Refresh
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* TABLE */}
            <div className="lg:col-span-8">
              {loading ? (
                <div className="flex items-center justify-center py-24">
                  <div className="size-8 border-2 border-[#C46B48] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : applications.length === 0 ? (
                <div className="text-center py-24 border border-[#EBEAE5] bg-[#FCFBF8]">
                  <p className="text-sm text-[#5F6368]">No applications found.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-0 border border-[#EBEAE5] bg-[#FCFBF8]">
                  {applications.map((app, i) => {
                    const cfg = statusConfig[app.status] ?? statusConfig.PENDING;
                    const isSelected = selected?.id === app.id;
                    return (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => setSelected(isSelected ? null : app)}
                        className={`text-left p-5 transition-all duration-200 ${
                          i !== 0 ? "border-t border-[#EBEAE5]" : ""
                        } ${
                          isSelected
                            ? "bg-[#F5F4F0]"
                            : "hover:bg-[#F5F4F0]/60"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex flex-col gap-1 flex-1 min-w-0">
                            <div className="flex items-center gap-3">
                              <span className="font-serif text-base text-[#111111] truncate">
                                {app.fullName}
                              </span>
                              <span
                                className={`text-[10px] uppercase tracking-widest px-2 py-0.5 font-semibold ${cfg.bg} ${cfg.text}`}
                              >
                                {cfg.label}
                              </span>
                            </div>
                            <p className="text-xs text-[#5F6368]">{app.email}</p>
                            <p className="text-xs text-[#5F6368]">
                              {app.selectedService.title}
                              {app.company && ` · ${app.company}`}
                            </p>
                          </div>
                          <div className="flex flex-col items-end gap-1 shrink-0">
                            <span className="font-mono text-xs text-[#C46B48]">
                              {app.bookingReference}
                            </span>
                            <span className="text-[11px] text-[#5F6368] flex items-center gap-1">
                              <Clock className="size-3" />
                              {new Date(app.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* PAGINATION */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-6">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="text-xs uppercase tracking-widest text-[#5F6368] hover:text-[#111111] disabled:opacity-30 transition-colors"
                  >
                    ← Previous
                  </button>
                  <span className="text-xs text-[#5F6368]">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="text-xs uppercase tracking-widest text-[#5F6368] hover:text-[#111111] disabled:opacity-30 transition-colors"
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>

            {/* DETAIL PANEL */}
            <div className="lg:col-span-4">
              {selected ? (
                <div className="border border-[#EBEAE5] bg-[#FCFBF8] p-6 flex flex-col gap-6 sticky top-24">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[#5F6368] mb-1">
                      Application Detail
                    </p>
                    <h3 className="font-serif text-2xl text-[#111111]">
                      {selected.fullName}
                    </h3>
                    <p className="text-sm text-[#5F6368] mt-1">{selected.email}</p>
                    {selected.company && (
                      <p className="text-xs text-[#5F6368]">{selected.company}</p>
                    )}
                  </div>

                  <div className="border-t border-[#EBEAE5] pt-5 flex flex-col gap-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#5F6368]">Service</span>
                      <span className="text-[#111111] font-medium text-right">
                        {selected.selectedService.title}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#5F6368]">Reference</span>
                      <span className="font-mono text-[#C46B48] text-xs">
                        {selected.bookingReference}
                      </span>
                    </div>
                    {selected.industry && (
                      <div className="flex justify-between text-sm">
                        <span className="text-[#5F6368]">Industry</span>
                        <span className="text-[#111111]">{selected.industry}</span>
                      </div>
                    )}
                    {selected.country && (
                      <div className="flex justify-between text-sm">
                        <span className="text-[#5F6368]">Country</span>
                        <span className="text-[#111111]">{selected.country}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-[#5F6368]">Applied</span>
                      <span className="text-[#111111]">
                        {new Date(selected.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-[#EBEAE5] pt-5 flex flex-col gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[#5F6368] mb-2">
                        Biggest Challenge
                      </p>
                      <p className="text-sm text-[#111111] leading-relaxed line-clamp-4">
                        {selected.biggestChallenge}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[#5F6368] mb-2">
                        Business Goals
                      </p>
                      <p className="text-sm text-[#111111] leading-relaxed line-clamp-4">
                        {selected.businessGoals}
                      </p>
                    </div>
                  </div>

                  {/* STATUS UPDATE */}
                  <div className="border-t border-[#EBEAE5] pt-5">
                    <p className="text-[10px] uppercase tracking-widest text-[#5F6368] mb-3">
                      Update Status
                    </p>
                    <div className="flex flex-col gap-2">
                      {(["PENDING", "BOOKED", "COMPLETED", "REJECTED"] as const).map(
                        (s) => {
                          const cfg = statusConfig[s];
                          const isActive = selected.status === s;
                          return (
                            <button
                              key={s}
                              onClick={() => updateStatus(selected.id, s)}
                              disabled={isActive || updating === selected.id}
                              className={`px-3 py-2 text-xs uppercase tracking-widest font-medium transition-all text-left border ${
                                isActive
                                  ? `${cfg.bg} ${cfg.text} border-transparent`
                                  : "border-[#EBEAE5] text-[#5F6368] hover:border-[#111111] hover:text-[#111111]"
                              } disabled:cursor-default`}
                            >
                              {cfg.label}
                              {isActive && " ✓"}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="border border-dashed border-[#EBEAE5] p-8 text-center flex flex-col items-center justify-center gap-3 min-h-[200px]">
                  <ArrowUpRight className="size-6 text-[#EBEAE5]" />
                  <p className="text-sm text-[#5F6368]">
                    Select an application to view details
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
