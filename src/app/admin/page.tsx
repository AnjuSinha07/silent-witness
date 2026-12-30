
"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  FileText,
  Map,
  LogOut,
  RefreshCw,
  ShieldCheck,
  MapPin,
  Clock,
  Menu,
  X,
  AlertCircle,
  Activity,
  ArrowUpRight,
  Moon,
  Sparkles,
  LockKeyhole,
  Crown,
} from "lucide-react";
import { CAMPUS_AREAS } from "@/lib/campus-areas";

type AdminStats = {
  totalReports: number;
  publishedConcerns: number;
  categoryBreakdown: { category: string; count: number }[];
  areaBreakdown: { areaId: string; count: number }[];
  timeTrends: { timeBucket: string; count: number }[];
};

const timeOrder = ["morning", "afternoon", "evening", "night"];

const timeIcons = {
  morning: "🌅",
  afternoon: "☀️",
  evening: "🌇",
  night: "🌙",
};

export default function AdminDashboard() {
  const router = useRouter();

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  async function loadStats() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/admin/stats", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load statistics");
      }

      setStats(data.stats);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load statistics"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  async function logout() {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
    );

    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  const label = (value: string) =>
    value.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const getAreaName = (id: string) =>
    CAMPUS_AREAS.find((area) => area.id === id)?.name ?? label(id);

  const getPercentage = (count: number, total: number) =>
    total > 0 ? Math.round((count / total) * 100) : 0;

  const maxCategory = Math.max(
    1,
    ...(stats?.categoryBreakdown.map((x) => x.count) ?? [])
  );

  const maxArea = Math.max(
    1,
    ...(stats?.areaBreakdown.map((x) => x.count) ?? [])
  );

  const maxTime = Math.max(
    1,
    ...(stats?.timeTrends.map((x) => x.count) ?? [])
  );

  function Bar({
    count,
    max,
    color,
  }: {
    count: number;
    max: number;
    color: string;
  }) {
    return (
      <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
        <div
          className="sw-admin-bar h-full rounded-full"
          style={{
            width: `${(count / Math.max(max, 1)) * 100}%`,
            background: color,
          }}
        />
      </div>
    );
  }

  return (
    <main className="sw-admin min-h-screen text-[#F1F5F2] md:flex">
      <div className="sw-admin-glow pointer-events-none fixed inset-0" />
      <div className="sw-admin-stars pointer-events-none fixed inset-0" />
      <div className="sw-admin-moonlight pointer-events-none fixed inset-0" />

      {/* SIDEBAR */}
      <aside
        className={`sw-sidebar fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#A0B49B]/10 bg-[#101C32]/95 p-6 backdrop-blur-2xl transition-transform duration-300 md:static md:min-h-screen md:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="sw-sidebar-architecture pointer-events-none absolute inset-0" />

        <div className="relative mb-12">
          {/* HOMEPAGE LOGO */}
          <Link
            href="/"
            className="group mb-5 flex items-center gap-3"
          >
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-[#A0B49B]/35 transition duration-500 group-hover:rotate-45 group-hover:border-[#A0B49B]/70" />
              <span className="absolute inset-[-4px] rounded-full border border-dashed border-[#A0B49B]/20 transition duration-700 group-hover:rotate-[-45deg]" />

              <img
                src="/logo.png"
                alt="Silent Witness"
                className="relative z-10 h-10 w-auto object-contain transition duration-300 group-hover:scale-110"
              />
            </div>

            <div>
              <p className="text-[13px] font-bold tracking-[0.12em] text-[#F1F5F2]">
                SILENT WITNESS
              </p>
              <p className="mt-1 text-[9px] tracking-[0.17em] text-[#A0B49B]/75">
                CAMPUS AWARENESS
              </p>
            </div>
          </Link>

          {/* BACK TO HOME BUTTON */}
<Link
  href="/"
  onClick={() => setMenuOpen(false)}
  className="mb-5 flex items-center justify-center gap-2 rounded-xl border border-[#A0B49B]/25 bg-[#A0B49B]/[0.08] px-4 py-3 text-xs font-medium tracking-wide text-[#D6DED5] transition-all duration-300 hover:border-[#A0B49B]/50 hover:bg-[#A0B49B]/15 hover:text-white hover:shadow-[0_0_20px_rgba(160,180,155,0.08)]"
>
  <ArrowUpRight size={15} className="rotate-[-135deg]" />
  Back to Home
</Link>

<div className="sw-sidebar-rule mb-5" />

          <p className="text-[10px] tracking-[0.2em] text-[#718697]">
            CONTROL CENTRE
          </p>

          <h2 className="mt-2 text-xl font-semibold tracking-wide">
            Administration
          </h2>

          <p className="mt-2 text-xs text-[#91A2AD]">
            NSUT Dwarka workspace
          </p>
        </div>

        <p className="relative mb-3 px-3 text-[10px] font-semibold tracking-[0.24em] text-[#718697]">
          WORKSPACE
        </p>

        <nav className="relative space-y-2">
          <a
            href="/admin"
            className="sw-nav-active flex items-center gap-3 rounded-xl border border-[#A0B49B]/20 px-4 py-3.5 text-sm font-medium text-[#E7EFE5]"
          >
            <LayoutDashboard size={18} className="text-[#A0B49B]" />
            Dashboard
            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#A0B49B] shadow-[0_0_10px_#A0B49B]" />
          </a>

          <a
            href="/report"
            className="sw-nav-link flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-[#AAB9C3]"
          >
            <FileText size={18} />
            Report Form
            <ArrowUpRight size={14} className="ml-auto opacity-40" />
          </a>

          <a
            href="/map"
            className="sw-nav-link flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-[#AAB9C3]"
          >
            <Map size={18} />
            Campus Map
            <ArrowUpRight size={14} className="ml-auto opacity-40" />
          </a>
        </nav>

        <div className="relative mt-auto">
          <div className="sw-sidebar-note mb-5 rounded-2xl border border-[#A0B49B]/15 bg-gradient-to-br from-[#263B50]/80 to-[#101C32]/90 p-4">
            <div className="mb-3 flex items-center gap-2">
              <LockKeyhole size={14} className="text-[#A0B49B]" />
              <span className="text-xs font-medium text-[#D6DED5]">
                Privacy by design
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-[#91A2AD]">
              Collective awareness through anonymous, aggregated information.
            </p>
            <div className="mt-4 h-px bg-gradient-to-r from-[#A0B49B]/40 to-transparent" />
            <p className="mt-3 text-[9px] tracking-[0.16em] text-[#718697]">
              PROTECTED ADMIN ENVIRONMENT
            </p>
          </div>

          <button
            onClick={logout}
            className="sw-logout flex w-full items-center gap-3 rounded-xl border border-white/[0.07] px-4 py-3 text-sm text-[#AAB9C3]"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* MAIN CONTENT */}
      <section className="relative z-10 min-w-0 flex-1">
        <header className="sw-topbar sticky top-0 z-30 flex items-center justify-between border-b border-white/[0.07] px-5 py-5 backdrop-blur-xl md:px-9">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-lg border border-white/10 p-2 text-[#D6DED5] md:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div>
              <div className="flex items-center gap-2">
                <p className="text-[10px] tracking-[0.24em] text-[#A0B49B]">
                  ADMINISTRATOR
                </p>
                <span className="h-1 w-1 rounded-full bg-[#A0B49B]" />
                <span className="text-[10px] text-[#718697]">
                  NSUT DWARKA
                </span>
              </div>
              <h1 className="mt-1 text-lg font-semibold tracking-wide md:text-xl">
                Dashboard Overview
              </h1>
            </div>
          </div>

          <button
            onClick={loadStats}
            disabled={loading}
            className="sw-refresh group flex items-center gap-2 rounded-xl border border-[#A0B49B]/20 bg-[#263B50]/60 px-3 py-2.5 text-xs text-[#D6DED5] disabled:opacity-50 md:px-4 md:text-sm"
          >
            <RefreshCw
              size={15}
              className={
                loading
                  ? "animate-spin"
                  : "transition-transform group-hover:rotate-90"
              }
            />
            <span className="hidden sm:inline">Refresh data</span>
          </button>
        </header>

        <div className="mx-auto max-w-7xl px-5 py-8 md:px-9 md:py-10">
          {/* AUTHORITY WELCOME PANEL */}
          <section className="sw-admin-enter sw-welcome relative mb-9 overflow-hidden rounded-3xl border border-[#A0B49B]/20 bg-gradient-to-br from-[#263B50] via-[#1B2C43] to-[#101C32] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.25)] md:p-9">
            <div className="sw-welcome-glow pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full" />
            <div className="sw-welcome-light pointer-events-none absolute bottom-[-100px] left-[30%] h-60 w-60 rounded-full" />

            <div className="sw-welcome-arch pointer-events-none absolute right-8 top-5 hidden h-[270px] w-[210px] md:block">
              <div className="sw-arch-outer" />
              <div className="sw-arch-inner" />
              <div className="sw-arch-glow" />
              <div className="sw-arch-seal">
                <div className="sw-arch-seal-inner">
                  <Crown size={27} />
                </div>
              </div>
              <div className="sw-arch-base" />
            </div>

            <div className="relative z-10 max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A0B49B]/25 bg-[#A0B49B]/10 px-3 py-1.5">
                <Sparkles size={13} className="text-[#A0B49B]" />
                <span className="text-[10px] tracking-[0.16em] text-[#D6DED5]">
                  CAMPUS INSIGHT CENTRE
                </span>
              </div>

              <p className="mb-3 text-[10px] tracking-[0.22em] text-[#91A2AD]">
                THE ADMINISTRATIVE OBSERVATORY
              </p>

              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Welcome back,{" "}
                <span className="text-[#A0B49B]">Admin.</span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#B3C1C8]">
                A clearer view of collective campus concerns. Explore
                aggregated reports and understand the patterns emerging
                across campus.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-[11px] text-[#91A2AD]">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A0B49B] shadow-[0_0_8px_#A0B49B]" />
                  Anonymous reporting
                </span>
                <span className="text-white/20">•</span>
                <span>Aggregated insights only</span>
              </div>

              <div className="sw-welcome-divider mt-7 h-px max-w-md" />
            </div>
          </section>

          {/* LOADING */}
          {loading && (
            <div className="sw-loading rounded-2xl border border-white/10 bg-[#1B2C43]/70 p-12 text-center backdrop-blur-xl">
              <div className="sw-loading-seal mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#A0B49B]/30">
                <RefreshCw className="animate-spin text-[#A0B49B]" size={24} />
              </div>
              <p className="text-sm text-[#D6DED5]">
                Gathering campus insights...
              </p>
              <p className="mt-2 text-xs text-[#718697]">
                Loading aggregated statistics
              </p>
            </div>
          )}

          {/* ERROR */}
          {error && !loading && (
            <div className="rounded-2xl border border-red-300/20 bg-red-950/20 p-6 backdrop-blur-xl">
              <div className="flex items-center gap-3 text-red-200">
                <AlertCircle size={20} />
                <p className="text-sm">{error}</p>
              </div>
              <button
                onClick={loadStats}
                className="mt-5 rounded-xl border border-red-300/20 bg-red-400/10 px-4 py-2 text-sm text-red-100 transition hover:bg-red-400/20"
              >
                Try again
              </button>
            </div>
          )}

          {/* DASHBOARD DATA */}
          {stats && !loading && (
            <>
              {/* METRIC CARDS */}
              <section className="mb-9 grid gap-5 sm:grid-cols-2">
                <div className="sw-admin-card group relative overflow-hidden rounded-2xl border border-[#A0B49B]/20 bg-gradient-to-br from-[#263B50]/90 to-[#17263B]/95 p-6 backdrop-blur-xl">
                  <div className="sw-card-corner sw-card-corner-one" />
                  <div className="sw-card-corner sw-card-corner-two" />
                  <div className="sw-card-orbit absolute -right-8 -top-8 h-32 w-32 rounded-full" />

                  <div className="relative flex items-start justify-between">
                    <div>
                      <p className="text-xs tracking-[0.12em] text-[#AAB9C3]">
                        TOTAL SUBMISSIONS
                      </p>
                      <h3 className="sw-metric-number mt-5 text-4xl font-semibold tracking-tight text-[#F1F5F2]">
                        {stats.totalReports}
                      </h3>
                      <p className="mt-2 text-xs text-[#91A2AD]">
                        Anonymous reports received
                      </p>
                    </div>
                    <div className="sw-metric-icon rounded-xl border border-[#A0B49B]/25 bg-[#A0B49B]/10 p-3">
                      <FileText size={23} className="text-[#A0B49B]" />
                    </div>
                  </div>

                  <div className="sw-card-divider mt-7 h-px" />
                  <p className="mt-3 text-[10px] tracking-[0.16em] text-[#718697]">
                    ALL RECORDED REPORTS
                  </p>
                </div>

                <div className="sw-admin-card group relative overflow-hidden rounded-2xl border border-[#526F70]/35 bg-gradient-to-br from-[#263B50]/90 to-[#17263B]/95 p-6 backdrop-blur-xl">
                  <div className="sw-card-corner sw-card-corner-one" />
                  <div className="sw-card-corner sw-card-corner-two" />
                  <div className="sw-card-orbit absolute -right-8 -top-8 h-32 w-32 rounded-full" />

                  <div className="relative flex items-start justify-between">
                    <div>
                      <p className="text-xs tracking-[0.12em] text-[#AAB9C3]">
                        COLLECTIVE INSIGHTS
                      </p>
                      <h3 className="sw-metric-number mt-5 text-4xl font-semibold tracking-tight text-[#F1F5F2]">
                        {stats.publishedConcerns}
                      </h3>
                      <p className="mt-2 text-xs text-[#91A2AD]">
                        Published aggregated concerns
                      </p>
                    </div>
                    <div className="sw-metric-icon rounded-xl border border-[#A0B49B]/25 bg-[#A0B49B]/10 p-3">
                      <ShieldCheck size={23} className="text-[#A0B49B]" />
                    </div>
                  </div>

                  <div className="sw-card-divider mt-7 h-px" />
                  <p className="mt-3 text-[10px] tracking-[0.16em] text-[#718697]">
                    AGGREGATED CONCERNS ONLY
                  </p>
                </div>
              </section>

              {/* CATEGORY AND TIME PANELS */}
              <section className="mb-6 grid gap-6 lg:grid-cols-2">
                {/* CATEGORY BREAKDOWN */}
                <div className="sw-admin-panel rounded-2xl border border-white/[0.08] bg-[#1B2C43]/65 p-6 backdrop-blur-xl md:p-7">
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="sw-panel-icon rounded-xl border border-[#A0B49B]/15 bg-[#A0B49B]/10 p-2.5">
                        <ShieldCheck size={19} className="text-[#A0B49B]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#E7EFE5]">
                          Category Breakdown
                        </h3>
                        <p className="mt-1 text-[11px] text-[#718697]">
                          Distribution of recorded concern types
                        </p>
                      </div>
                    </div>
                    <Activity size={17} className="text-[#718697]" />
                  </div>

                  {stats.categoryBreakdown.length === 0 ? (
                    <p className="text-sm text-[#91A2AD]">No data available.</p>
                  ) : (
                    <div className="space-y-7">
                      {stats.categoryBreakdown.map((item, index) => {
                        const percentage = getPercentage(
                          item.count,
                          stats.totalReports
                        );

                        return (
                          <div
                            key={item.category}
                            className="sw-data-row"
                            style={{ animationDelay: `${index * 100}ms` }}
                          >
                            <div className="mb-3 flex items-center justify-between gap-3">
                              <div>
                                <p className="text-sm font-medium text-[#D6DED5]">
                                  {label(item.category)}
                                </p>
                                <p className="mt-1 text-[10px] text-[#718697]">
                                  {percentage}% of submissions
                                </p>
                              </div>

                              <span className="text-xl font-semibold tabular-nums text-[#E7EFE5]">
                                {item.count}
                              </span>
                            </div>

                            <div className="h-2.5 overflow-hidden rounded-full bg-[#101C32]">
                              <div
                                className="sw-admin-bar h-full rounded-full"
                                style={{
                                  width: `${percentage}%`,
                                  background:
                                    "linear-gradient(90deg, #526F70, #A0B49B)",
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* TIME TRENDS */}
                <div className="sw-admin-panel rounded-2xl border border-white/[0.08] bg-[#1B2C43]/65 p-6 backdrop-blur-xl md:p-7">
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="sw-panel-icon rounded-xl border border-[#A0B49B]/15 bg-[#A0B49B]/10 p-2.5">
                        <Clock size={19} className="text-[#A0B49B]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#E7EFE5]">
                          Time Trends
                        </h3>
                        <p className="mt-1 text-[11px] text-[#718697]">
                          Distribution across the day
                        </p>
                      </div>
                    </div>
                    <Moon size={17} className="text-[#718697]" />
                  </div>

                  {stats.timeTrends.length === 0 ? (
                    <p className="text-sm text-[#91A2AD]">No data available.</p>
                  ) : (
                    <>
                      <div className="mb-7 grid grid-cols-4 gap-2">
                        {timeOrder.map((time) => {
                          const item = stats.timeTrends.find(
                            (entry) => entry.timeBucket === time
                          );
                          const count = item?.count ?? 0;

                          return (
                            <div
                              key={time}
                              className="rounded-xl border border-white/[0.07] bg-[#101C32]/60 p-3 text-center transition hover:border-[#A0B49B]/30"
                            >
                              <span className="text-xl">
                                {timeIcons[time as keyof typeof timeIcons]}
                              </span>
                              <p className="mt-2 text-[10px] text-[#91A2AD]">
                                {label(time)}
                              </p>
                              <p className="mt-1 text-lg font-semibold tabular-nums text-[#E7EFE5]">
                                {count}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="space-y-5">
                        {timeOrder.map((time, index) => {
                          const item = stats.timeTrends.find(
                            (entry) => entry.timeBucket === time
                          );
                          const count = item?.count ?? 0;
                          const percentage = getPercentage(
                            count,
                            stats.totalReports
                          );

                          return (
                            <div
                              key={time}
                              className="sw-data-row"
                              style={{ animationDelay: `${index * 90}ms` }}
                            >
                              <div className="mb-2 flex justify-between text-xs">
                                <span className="text-[#C5D0D1]">
                                  {timeIcons[time as keyof typeof timeIcons]}{" "}
                                  {label(time)}
                                </span>
                                <span className="tabular-nums text-[#D6DED5]">
                                  {percentage}%
                                </span>
                              </div>

                              <div className="h-2 overflow-hidden rounded-full bg-[#101C32]">
                                <div
                                  className="sw-admin-bar h-full rounded-full"
                                  style={{
                                    width: `${percentage}%`,
                                    background:
                                      "linear-gradient(90deg, #263B50, #526F70, #A0B49B)",
                                  }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              </section>

              {/* CAMPUS AREA BREAKDOWN */}
              <section className="sw-admin-panel sw-area-panel mb-7 rounded-2xl border border-white/[0.08] bg-[#1B2C43]/65 p-6 backdrop-blur-xl md:p-7">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="sw-panel-icon rounded-xl border border-[#A0B49B]/15 bg-[#A0B49B]/10 p-2.5">
                      <MapPin size={19} className="text-[#A0B49B]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#E7EFE5]">
                        Campus Area Breakdown
                      </h3>
                      <p className="mt-1 text-[11px] text-[#718697]">
                        Recorded submissions across campus locations
                      </p>
                    </div>
                  </div>

                  <a
                    href="/map"
                    className="flex items-center gap-1 text-xs text-[#A0B49B] transition hover:text-[#D6DED5]"
                  >
                    Explore map <ArrowUpRight size={14} />
                  </a>
                </div>

                {stats.areaBreakdown.length === 0 ? (
                  <p className="text-sm text-[#91A2AD]">No data available.</p>
                ) : (
                  <div className="grid gap-4 md:grid-cols-2">
                    {[...stats.areaBreakdown]
                      .sort((a, b) => b.count - a.count)
                      .map((item, index) => {
                        const percentage = getPercentage(
                          item.count,
                          stats.totalReports
                        );

                        return (
                          <div
                            key={item.areaId}
                            className="sw-location-card rounded-xl border border-white/[0.06] bg-[#101C32]/55 p-4"
                            style={{ animationDelay: `${index * 75}ms` }}
                          >
                            <div className="mb-3 flex items-center justify-between gap-3">
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#A0B49B]/15 bg-[#A0B49B]/10">
                                  <MapPin size={16} className="text-[#A0B49B]" />
                                </div>

                                <div className="min-w-0">
                                  <p className="truncate text-sm font-medium text-[#D6DED5]">
                                    {getAreaName(item.areaId)}
                                  </p>
                                  <p className="mt-1 text-[10px] text-[#718697]">
                                    {percentage}% of submissions
                                  </p>
                                </div>
                              </div>

                              <span className="text-xl font-semibold tabular-nums text-[#E7EFE5]">
                                {item.count}
                              </span>
                            </div>

                            <div className="h-2 overflow-hidden rounded-full bg-[#263B50]">
                              <div
                                className="sw-admin-bar h-full rounded-full"
                                style={{
                                  width: `${percentage}%`,
                                  background:
                                    "linear-gradient(90deg, #526F70, #A0B49B)",
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </section>

              {/* PRIVACY NOTE */}
              <section className="sw-privacy relative overflow-hidden rounded-2xl border border-[#A0B49B]/15 bg-gradient-to-r from-[#263B50]/75 to-[#1B2C43]/75 p-5 backdrop-blur-xl md:p-6">
                <div className="sw-privacy-glow pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full" />

                <div className="relative flex items-start gap-4">
                  <div className="rounded-xl border border-[#A0B49B]/20 bg-[#A0B49B]/10 p-2.5">
                    <ShieldCheck size={20} className="text-[#A0B49B]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#E7EFE5]">
                      Privacy-first dashboard
                    </h4>
                    <p className="mt-2 max-w-3xl text-xs leading-6 text-[#AAB9C3]">
                      Only aggregated statistics are displayed. Individual
                      anonymous reports and reporter identities are not shown.
                      Published concerns follow the platform&apos;s aggregation
                      threshold. These figures are not official safety ratings.
                    </p>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
      </section>

      <style jsx>{`
        .sw-admin {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 65% 0%, rgba(82, 111, 112, 0.2), transparent 42%),
            radial-gradient(ellipse at 100% 70%, rgba(38, 59, 80, 0.38), transparent 45%),
            #101c32;
        }

        .sw-admin-glow {
          z-index: -3;
          background:
            radial-gradient(circle at 75% 20%, rgba(160, 180, 155, 0.09), transparent 24%),
            radial-gradient(circle at 15% 80%, rgba(82, 111, 112, 0.1), transparent 30%);
          animation: ambientGlow 12s ease-in-out infinite alternate;
        }

        .sw-admin-stars {
          z-index: -2;
          opacity: 0.2;
          background-image:
            radial-gradient(1px 1px at 12% 18%, #d6ded5 99%, transparent),
            radial-gradient(1px 1px at 78% 12%, #d6ded5 99%, transparent),
            radial-gradient(1.5px 1.5px at 88% 42%, #a0b49b 99%, transparent),
            radial-gradient(1px 1px at 22% 64%, #d6ded5 99%, transparent),
            radial-gradient(1px 1px at 65% 78%, #a0b49b 99%, transparent);
          background-size: 390px 390px;
          animation: starTwinkle 10s ease-in-out infinite alternate;
        }

        .sw-admin-moonlight {
          z-index: -1;
          opacity: 0.45;
          background:
            linear-gradient(115deg, transparent 48%, rgba(160, 180, 155, 0.025) 50%, transparent 53%),
            radial-gradient(ellipse at 85% 15%, rgba(160, 180, 155, 0.07), transparent 35%);
          animation: moonDrift 18s ease-in-out infinite alternate;
        }

        .sw-sidebar {
          box-shadow: 15px 0 55px rgba(0, 0, 0, 0.14);
        }

        .sw-sidebar-architecture {
          opacity: 0.5;
          background:
            linear-gradient(90deg, transparent 48%, rgba(160, 180, 155, 0.035) 49%, transparent 50%),
            radial-gradient(ellipse at 50% 0%, rgba(160, 180, 155, 0.07), transparent 55%);
        }

        .sw-sidebar-rule {
          height: 1px;
          background: linear-gradient(90deg, rgba(160, 180, 155, 0.5), rgba(160, 180, 155, 0.08), transparent);
        }

        .sw-nav-active {
          background: linear-gradient(100deg, rgba(82, 111, 112, 0.32), rgba(38, 59, 80, 0.42));
          box-shadow: inset 3px 0 0 rgba(160, 180, 155, 0.85), 0 0 25px rgba(160, 180, 155, 0.04);
        }

        .sw-nav-link {
          transition: background 220ms ease, color 220ms ease, padding 220ms ease;
        }

        .sw-nav-link:hover {
          background: rgba(160, 180, 155, 0.07);
          color: #f1f5f2;
          padding-left: 19px;
        }

        .sw-sidebar-note {
          box-shadow: inset 0 1px rgba(255, 255, 255, 0.025);
        }

        .sw-logout {
          transition: all 250ms ease;
        }

        .sw-logout:hover {
          border-color: rgba(248, 113, 113, 0.3);
          background: rgba(248, 113, 113, 0.06);
          color: #fecaca;
          transform: translateX(3px);
        }

        .sw-topbar {
          background: rgba(16, 28, 50, 0.78);
        }

        .sw-refresh {
          transition: all 250ms ease;
        }

        .sw-refresh:hover {
          border-color: rgba(160, 180, 155, 0.5);
          background: rgba(82, 111, 112, 0.3);
          box-shadow: 0 0 22px rgba(160, 180, 155, 0.08);
        }

        .sw-admin-enter {
          animation: adminEnter 850ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }

        .sw-welcome {
          box-shadow: 0 25px 80px rgba(0, 0, 0, 0.25), inset 0 1px rgba(255, 255, 255, 0.035);
        }

        .sw-welcome-glow {
          background: rgba(160, 180, 155, 0.13);
          filter: blur(75px);
          animation: welcomeGlow 8s ease-in-out infinite alternate;
        }

        .sw-welcome-light {
          background: rgba(82, 111, 112, 0.2);
          filter: blur(65px);
        }

        .sw-welcome-arch {
          opacity: 0.9;
        }

        .sw-arch-outer {
          position: absolute;
          inset: 0 0 0;
          border: 1px solid rgba(160, 180, 155, 0.24);
          border-bottom: 0;
          border-radius: 110px 110px 0 0;
          background: linear-gradient(180deg, rgba(160, 180, 155, 0.045), transparent 65%);
          box-shadow: inset 0 0 35px rgba(160, 180, 155, 0.035);
        }

        .sw-arch-inner {
          position: absolute;
          inset: 13px 13px 0;
          border: 1px solid rgba(160, 180, 155, 0.12);
          border-bottom: 0;
          border-radius: 100px 100px 0 0;
        }

        .sw-arch-glow {
          position: absolute;
          top: 30px;
          left: 50%;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          transform: translateX(-50%);
          background: rgba(160, 180, 155, 0.1);
          filter: blur(35px);
          animation: sealGlow 5s ease-in-out infinite alternate;
        }

        .sw-arch-seal {
          position: absolute;
          top: 72px;
          left: 50%;
          display: flex;
          width: 70px;
          height: 70px;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(160, 180, 155, 0.45);
          border-radius: 50%;
          transform: translateX(-50%);
          background: rgba(16, 28, 50, 0.8);
          color: #a0b49b;
          box-shadow: 0 0 30px rgba(160, 180, 155, 0.12), inset 0 0 20px rgba(160, 180, 155, 0.06);
        }

        .sw-arch-seal::before {
          content: "";
          position: absolute;
          inset: -7px;
          border: 1px dashed rgba(160, 180, 155, 0.4);
          border-radius: 50%;
          animation: sealRotate 18s linear infinite;
        }

        .sw-arch-seal-inner {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sw-arch-base {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(160, 180, 155, 0.5), transparent);
        }

        .sw-welcome-divider {
          background: linear-gradient(90deg, rgba(160, 180, 155, 0.55), rgba(82, 111, 112, 0.2), transparent);
        }

        .sw-loading {
          animation: adminEnter 500ms ease both;
        }

        .sw-loading-seal {
          box-shadow: 0 0 25px rgba(160, 180, 155, 0.08);
        }

        .sw-admin-card,
        .sw-admin-panel {
          position: relative;
          transition: border-color 300ms ease, transform 300ms ease, box-shadow 300ms ease;
        }

        .sw-admin-card {
          box-shadow: inset 0 1px rgba(255, 255, 255, 0.025);
        }

        .sw-admin-card:hover,
        .sw-admin-panel:hover {
          border-color: rgba(160, 180, 155, 0.3);
          box-shadow: 0 18px 50px rgba(0, 0, 0, 0.2), 0 0 25px rgba(160, 180, 155, 0.035);
        }

        .sw-admin-card:hover {
          transform: translateY(-4px);
        }

        .sw-card-corner {
          position: absolute;
          width: 22px;
          height: 22px;
          pointer-events: none;
          opacity: 0.55;
          transition: opacity 250ms ease;
        }

        .sw-card-corner-one {
          top: 12px;
          right: 12px;
          border-top: 1px solid rgba(160, 180, 155, 0.55);
          border-right: 1px solid rgba(160, 180, 155, 0.55);
        }

        .sw-card-corner-two {
          bottom: 12px;
          left: 12px;
          border-bottom: 1px solid rgba(160, 180, 155, 0.3);
          border-left: 1px solid rgba(160, 180, 155, 0.3);
        }

        .sw-admin-card:hover .sw-card-corner {
          opacity: 1;
        }

        .sw-card-orbit {
          border: 1px solid rgba(160, 180, 155, 0.09);
          box-shadow: 0 0 30px rgba(160, 180, 155, 0.035);
          transition: transform 600ms ease, border-color 300ms ease;
        }

        .sw-admin-card:hover .sw-card-orbit {
          transform: scale(1.15);
          border-color: rgba(160, 180, 155, 0.2);
        }

        .sw-metric-icon {
          transition: transform 300ms ease, box-shadow 300ms ease;
        }

        .sw-admin-card:hover .sw-metric-icon {
          transform: translateY(-3px);
          box-shadow: 0 0 25px rgba(160, 180, 155, 0.12);
        }

        .sw-card-divider {
          background: linear-gradient(90deg, rgba(160, 180, 155, 0.55), rgba(82, 111, 112, 0.25), transparent);
        }

        .sw-panel-icon {
          transition: transform 250ms ease, box-shadow 250ms ease;
        }

        .sw-admin-panel:hover .sw-panel-icon {
          transform: scale(1.06);
          box-shadow: 0 0 20px rgba(160, 180, 155, 0.08);
        }

        .sw-data-row {
          animation: dataEnter 550ms ease both;
        }

        .sw-admin-bar {
          position: relative;
          animation: barReveal 1.1s cubic-bezier(0.2, 0.7, 0.2, 1) both;
          box-shadow: 0 0 12px rgba(160, 180, 155, 0.18);
        }

        .sw-admin-bar::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(100deg, transparent 20%, rgba(255, 255, 255, 0.3), transparent 80%);
          transform: translateX(-100%);
          animation: barShimmer 4s ease-in-out infinite;
        }

        .sw-area-panel {
          overflow: hidden;
        }

        .sw-area-panel::before {
          content: "";
          position: absolute;
          top: 0;
          left: 8%;
          width: 84%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(160, 180, 155, 0.3), transparent);
        }

        .sw-location-card {
          animation: dataEnter 600ms ease both;
          transition: transform 250ms ease, border-color 250ms ease, background 250ms ease, box-shadow 250ms ease;
        }

        .sw-location-card:hover {
          transform: translateY(-3px);
          border-color: rgba(160, 180, 155, 0.3);
          background: rgba(38, 59, 80, 0.55);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
        }

        .sw-privacy {
          box-shadow: inset 0 1px rgba(255, 255, 255, 0.025);
        }

        .sw-privacy-glow {
          background: rgba(160, 180, 155, 0.1);
          filter: blur(35px);
          animation: welcomeGlow 7s ease-in-out infinite alternate;
        }

        @keyframes adminEnter {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes dataEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes barReveal {
          from {
            width: 0;
          }
        }

        @keyframes barShimmer {
          0%, 65% {
            transform: translateX(-100%);
          }
          90%, 100% {
            transform: translateX(100%);
          }
        }

        @keyframes ambientGlow {
          from {
            opacity: 0.55;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes starTwinkle {
          from {
            opacity: 0.12;
          }
          to {
            opacity: 0.24;
          }
        }

        @keyframes moonDrift {
          from {
            transform: translateX(-1%);
            opacity: 0.25;
          }
          to {
            transform: translateX(1%);
            opacity: 0.55;
          }
        }

        @keyframes welcomeGlow {
          from {
            opacity: 0.45;
            transform: scale(0.9);
          }
          to {
            opacity: 0.9;
            transform: scale(1.12);
          }
        }

        @keyframes sealGlow {
          from {
            opacity: 0.4;
            transform: translateX(-50%) scale(0.9);
          }
          to {
            opacity: 0.9;
            transform: translateX(-50%) scale(1.1);
          }
        }

        @keyframes sealRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
