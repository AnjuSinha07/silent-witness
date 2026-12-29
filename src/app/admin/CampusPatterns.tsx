
"use client";

import { useEffect, useState } from "react";
import {
  MapPin,
  Clock3,
  ShieldCheck,
  Sparkles,
  RefreshCw,
  Sun,
  Sunset,
  Moon,
  Sunrise,
} from "lucide-react";
import { CAMPUS_AREAS } from "@/lib/campus-areas";

type Concern = {
  id: string;
  areaId: string;
  category: string;
  reportCount: number;
  timeBucket: string;
  upvoteCount: number;
};

const timeDetails: Record<
  string,
  { label: string; icon: typeof Sun; color: string }
> = {
  morning: {
    label: "Morning",
    icon: Sunrise,
    color: "#A0B49B",
  },
  afternoon: {
    label: "Afternoon",
    icon: Sun,
    color: "#D6B779",
  },
  evening: {
    label: "Evening",
    icon: Sunset,
    color: "#B9A0C9",
  },
  night: {
    label: "Night",
    icon: Moon,
    color: "#8FAEC8",
  },
};

const formatLabel = (value: string) =>
  value.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());

export default function CampusPatterns() {
  const [concerns, setConcerns] = useState<Concern[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadPatterns() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/heatmap", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load campus patterns");
      }

      setConcerns(
        (data.concerns ?? []).filter(
          (item: Concern) =>
            item.id &&
            item.areaId &&
            item.reportCount >= 5 &&
            timeDetails[item.timeBucket]
        )
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load campus patterns"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPatterns();
  }, []);

  const getAreaName = (id: string) =>
    CAMPUS_AREAS.find((area) => area.id === id)?.name ??
    "Campus area";

  return (
    <section className="sw-pattern-section relative mb-7 overflow-hidden rounded-3xl border border-[#A0B49B]/20 bg-gradient-to-br from-[#1B2C43] via-[#17283E] to-[#101C32] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.2)] md:p-8">

      <div className="sw-pattern-glow pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full" />
      <div className="sw-pattern-orbit pointer-events-none absolute -right-12 top-12 h-52 w-52 rounded-full" />

      <div className="relative z-10">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold tracking-[0.23em] text-[#A0B49B]">
              <Sparkles size={14} />
              OBSERVATORY INTELLIGENCE
            </div>

            <h3 className="text-xl font-semibold text-[#F1F5F2] md:text-2xl">
              Campus Patterns
            </h3>

            <p className="mt-2 max-w-xl text-xs leading-6 text-[#91A2AD]">
              Published community concerns with qualifying
              area, category and time-period information.
            </p>
          </div>

          <button
            onClick={loadPatterns}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-[#A0B49B]/25 bg-[#263B50]/60 px-4 py-2.5 text-xs text-[#D6DED5] transition hover:border-[#A0B49B]/60 hover:bg-[#526F70]/30 disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {loading && (
          <div className="flex min-h-40 items-center justify-center text-sm text-[#91A2AD]">
            Gathering published campus patterns...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-300/20 bg-red-950/20 p-5 text-sm text-red-200">
            {error}
          </div>
        )}

        {!loading && !error && concerns.length === 0 && (
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-8 text-center">
            <ShieldCheck
              size={28}
              className="mx-auto mb-3 text-[#A0B49B]"
            />
            <p className="text-sm text-[#D6DED5]">
              No published patterns available yet.
            </p>
            <p className="mt-2 text-xs text-[#718697]">
              Qualifying patterns will appear here when available.
            </p>
          </div>
        )}

        {!loading && !error && concerns.length > 0 && (
          <>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#A0B49B]/20 bg-[#A0B49B]/10 px-3 py-1.5 text-[10px] tracking-wider text-[#D6DED5]">
                {concerns.length} PUBLISHED GROUPS
              </span>

              <span className="text-[10px] text-[#718697]">
                Minimum group size: 5 reports
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {concerns.map((concern, index) => {
                const time = timeDetails[concern.timeBucket];
                const TimeIcon = time.icon;

                return (
                  <article
                    key={concern.id}
                    className="sw-pattern-card group relative overflow-hidden rounded-2xl border border-[#A0B49B]/15 bg-[#101C32]/55 p-5"
                    style={{
                      animationDelay: `${index * 100}ms`,
                    }}
                  >
                    <div
                      className="absolute right-0 top-0 h-28 w-28 rounded-full opacity-10 blur-2xl"
                      style={{ background: time.color }}
                    />

                    <div className="relative">
                      <div className="mb-5 flex items-center justify-between">
                        <span className="text-[9px] tracking-[0.2em] text-[#718697]">
                          PUBLISHED CONCERN
                        </span>

                        <div
                          className="rounded-xl border p-2"
                          style={{
                            borderColor: `${time.color}40`,
                            background: `${time.color}12`,
                            color: time.color,
                          }}
                        >
                          <TimeIcon size={17} />
                        </div>
                      </div>

                      <div className="mb-5">
                        <h4 className="text-lg font-semibold text-[#E7EFE5]">
                          {getAreaName(concern.areaId)}
                        </h4>

                        <p className="mt-1 text-xs text-[#91A2AD]">
                          {formatLabel(concern.category)}
                        </p>
                      </div>

                      <div className="flex items-end justify-between border-t border-white/[0.07] pt-4">
                        <div>
                          <p className="mb-1 text-[9px] tracking-[0.17em] text-[#718697]">
                            TIME PERIOD
                          </p>
                          <p className="flex items-center gap-2 text-xs text-[#D6DED5]">
                            <Clock3 size={13} />
                            {time.label}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="mb-1 text-[9px] tracking-[0.17em] text-[#718697]">
                            GROUP SIZE
                          </p>
                          <p className="text-2xl font-semibold tabular-nums text-[#A0B49B]">
                            {concern.reportCount}+
                          </p>
                        </div>
                      </div>

                      <div className="sw-pattern-line mt-4 h-px" />
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}

        <div className="mt-6 flex items-start gap-2 border-t border-white/[0.07] pt-4">
          <ShieldCheck
            size={15}
            className="mt-0.5 shrink-0 text-[#A0B49B]"
          />
          <p className="text-[10px] leading-5 text-[#718697]">
            Only published aggregate groups meeting the minimum
            threshold are displayed. These patterns are not
            official safety ratings or predictions.
          </p>
        </div>
      </div>

      <style jsx>{`
        .sw-pattern-glow {
          background: rgba(160, 180, 155, 0.13);
          filter: blur(75px);
          animation: patternGlow 8s ease-in-out infinite alternate;
        }

        .sw-pattern-orbit {
          border: 1px solid rgba(160, 180, 155, 0.09);
          box-shadow: 0 0 35px rgba(160, 180, 155, 0.04);
          animation: orbitDrift 16s linear infinite;
        }

        .sw-pattern-card {
          animation: patternEnter 650ms ease both;
          transition: transform 300ms ease, border-color 300ms ease, box-shadow 300ms ease;
        }

        .sw-pattern-card:hover {
          transform: translateY(-5px);
          border-color: rgba(160, 180, 155, 0.4);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2), 0 0 20px rgba(160, 180, 155, 0.05);
        }

        .sw-pattern-line {
          background: linear-gradient(90deg, rgba(160, 180, 155, 0.5), transparent);
        }

        @keyframes patternEnter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes patternGlow {
          from {
            opacity: 0.35;
            transform: scale(0.9);
          }
          to {
            opacity: 0.85;
            transform: scale(1.12);
          }
        }

        @keyframes orbitDrift {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .sw-pattern-card,
          .sw-pattern-glow,
          .sw-pattern-orbit {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
