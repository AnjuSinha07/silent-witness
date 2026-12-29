
"use client";

import { useState } from "react";
import Footer from "@/components/Footer";
import {
  ReportCategory,
  TimeBucket,
  ReportResponse,
} from "@/lib/types";
import { CAMPUS_AREAS } from "@/lib/campus-areas";

const categories: {
  value: ReportCategory;
  label: string;
  description: string;
}[] = [
  { value: "poor_lighting", label: "Poor lighting", description: "Dark or poorly lit areas" },
  { value: "harassment", label: "Harassment", description: "Harassment or concerning behaviour" },
  { value: "theft_snatching", label: "Theft / Snatching", description: "Theft or snatching concerns" },
  { value: "unsafe_public_space", label: "Unsafe public space", description: "Places that feel unsafe" },
  { value: "other", label: "Other", description: "Any other safety concern" },
];

const timeBuckets: { value: TimeBucket; label: string }[] = [
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
  { value: "night", label: "Night" },
];

const areaGroups = [
  { value: "academic", label: "Academic Buildings" },
  { value: "administration", label: "Administration & Facilities" },
  { value: "campus_paths", label: "Campus Paths" },
  { value: "entry_parking", label: "Entry & Parking" },
  { value: "hostel", label: "Hostels" },
  { value: "recreation", label: "Open & Recreation Areas" },
  { value: "student_common", label: "Student & Common Areas" },
  { value: "other", label: "Other" },
];

export default function ReportPage() {
  const [category, setCategory] = useState<ReportCategory | "">("");
  const [areaId, setAreaId] = useState("");
  const [timeBucket, setTimeBucket] = useState<TimeBucket | "">("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!category || !areaId || !timeBucket) {
      setError("Please complete all required fields.");
      return;
    }

    if (note.length > 240) {
      setError("Your note cannot exceed 240 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          areaId,
          timeBucket,
          ...(note.trim() ? { note: note.trim() } : {}),
        }),
      });

      const contentType = response.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        throw new Error(
          "The reporting service is not connected yet. Your report has not been submitted."
        );
      }

      const data: ReportResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to submit your report.");
      }

      setMessage(
        "Your report has been submitted successfully. Thank you for speaking up."
      );

      setCategory("");
      setAreaId("");
      setTimeBucket("");
      setNote("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="sw-report-page relative min-h-screen overflow-hidden bg-[#101C32] px-4 py-12 text-[#F1F5F2] sm:px-6">

      {/* Animated ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="sw-aurora sw-aurora-one absolute -left-40 -top-32 h-[550px] w-[550px] rounded-full bg-[#526F70]/30 blur-[100px]" />

        <div className="sw-aurora sw-aurora-two absolute -right-40 top-[25%] h-[500px] w-[500px] rounded-full bg-[#A0B49B]/20 blur-[110px]" />

        <div className="sw-aurora sw-aurora-three absolute -bottom-48 left-[25%] h-[500px] w-[500px] rounded-full bg-blue-500/15 blur-[120px]" />

        <div className="sw-orb absolute left-[15%] top-[35%] h-3 w-3 rounded-full bg-[#D6DED5]/60 shadow-[0_0_25px_8px_rgba(160,180,155,0.25)]" />

        <div className="sw-orb sw-delay-one absolute right-[15%] top-[15%] h-2 w-2 rounded-full bg-[#A0B49B] shadow-[0_0_20px_6px_rgba(160,180,155,0.3)]" />

        <div className="sw-orb sw-delay-two absolute bottom-[20%] right-[25%] h-3 w-3 rounded-full bg-[#526F70] shadow-[0_0_25px_8px_rgba(82,111,112,0.4)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">

        {/* Header */}
        <header className="sw-reveal mb-10 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A0B49B]/30 bg-[#263B50]/70 px-4 py-2 backdrop-blur-xl">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#A0B49B]" />
            <span className="text-[10px] font-semibold tracking-[0.25em] text-[#D6DED5]">
              NSUT CAMPUS · COMMUNITY AWARENESS
            </span>
          </div>

          <p className="mb-3 text-sm font-bold tracking-[0.35em] text-[#A0B49B]">
            SILENT WITNESS
          </p>

          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Your voice <span className="text-[#A0B49B]">matters.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#B9C8C1]">
            Share a campus safety concern anonymously.
            Every report contributes to a more aware campus community.
          </p>
        </header>

        {/* Progress */}
        <div className="sw-reveal mb-6 grid grid-cols-4 gap-2">
          {["Concern", "Location", "Time", "Details"].map((step, index) => {
            const completed =
              index === 0 ? Boolean(category) :
              index === 1 ? Boolean(areaId) :
              index === 2 ? Boolean(timeBucket) :
              Boolean(note.trim());

            return (
              <div key={step} className="space-y-2">
                <div className={`h-1 rounded-full transition-all duration-700 ${
                  completed
                    ? "bg-[#A0B49B] shadow-[0_0_12px_rgba(160,180,155,0.6)]"
                    : "bg-[#526F70]/40"
                }`} />
                <p className="text-center text-[10px] tracking-wide text-[#AABBB8]">
                  {String(index + 1).padStart(2, "0")} · {step}
                </p>
              </div>
            );
          })}
        </div>

        {/* Glass form */}
        <form
          onSubmit={handleSubmit}
          className="sw-form-enter relative space-y-9 overflow-hidden rounded-[28px] border border-[#A0B49B]/30 bg-[#263B50]/65 p-5 shadow-[0_20px_100px_rgba(0,0,0,0.35),0_0_35px_rgba(160,180,155,0.08)] backdrop-blur-2xl sm:p-9"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A0B49B]/80 to-transparent" />

          {/* Category */}
          <section className="sw-section">
            <div className="mb-5">
              <p className="text-[10px] font-bold tracking-[0.3em] text-[#A0B49B]">
                01 — THE CONCERN
              </p>
              <h2 className="mt-2 text-xl font-semibold">What happened?</h2>
              <p className="mt-2 text-sm text-[#B9C8C1]">
                Select the category that best describes your concern.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {categories.map((item) => {
                const selected = category === item.value;

                return (
                  <label
                    key={item.value}
                    className={`sw-choice group flex cursor-pointer items-start gap-3 rounded-2xl border p-4 ${
                      selected
                        ? "sw-choice-selected border-[#A0B49B] bg-[#526F70]/40"
                        : "border-[#526F70]/40 bg-[#101C32]/40 hover:border-[#A0B49B]/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="category"
                      value={item.value}
                      checked={selected}
                      onChange={() => setCategory(item.value)}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#A0B49B]"
                      required
                    />

                    <span>
                      <span className="block text-sm font-semibold">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-[#B9C8C1]">
                        {item.description}
                      </span>
                    </span>

                    {selected && (
                      <span className="ml-auto text-[#A0B49B]">✓</span>
                    )}
                  </label>
                );
              })}
            </div>
          </section>

          <div className="border-t border-[#A0B49B]/15" />

          {/* Location */}
          <section className="sw-section">
            <div className="mb-5">
              <p className="text-[10px] font-bold tracking-[0.3em] text-[#A0B49B]">
                02 — THE LOCATION
              </p>
              <h2 className="mt-2 text-xl font-semibold">
                Where did it happen?
              </h2>
              <p className="mt-2 text-sm text-[#B9C8C1]">
                Choose the approximate campus area.
              </p>
            </div>

            <select
              value={areaId}
              onChange={(e) => setAreaId(e.target.value)}
              required
              className="w-full cursor-pointer rounded-2xl border border-[#526F70]/50 bg-[#101C32] px-4 py-4 text-sm text-[#F1F5F2] outline-none transition-all duration-300 hover:border-[#A0B49B]/60 focus:border-[#A0B49B] focus:ring-2 focus:ring-[#A0B49B]/20"
            >
              <option value="">Select a campus area</option>
              {areaGroups.map((group) => (
                <optgroup key={group.value} label={group.label}>
                  {CAMPUS_AREAS
                    .filter((area) => area.category === group.value)
                    .map((area) => (
                      <option key={area.id} value={area.id}>
                        {area.name}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>

            <p className="mt-3 text-xs text-[#91AAA3]">
              ● Only an approximate campus area is requested, not your exact location.
            </p>
          </section>

          <div className="border-t border-[#A0B49B]/15" />

          {/* Time */}
          <section className="sw-section">
            <div className="mb-5">
              <p className="text-[10px] font-bold tracking-[0.3em] text-[#A0B49B]">
                03 — THE TIME
              </p>
              <h2 className="mt-2 text-xl font-semibold">
                When did it happen?
              </h2>
              <p className="mt-2 text-sm text-[#B9C8C1]">
                Select a broad time period.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {timeBuckets.map((item) => {
                const selected = timeBucket === item.value;

                return (
                  <label
                    key={item.value}
                    className={`sw-choice cursor-pointer rounded-2xl border px-3 py-4 text-center text-sm font-medium ${
                      selected
                        ? "sw-choice-selected border-[#A0B49B] bg-[#526F70]/40 text-white"
                        : "border-[#526F70]/40 bg-[#101C32]/40 text-[#D6DED5] hover:border-[#A0B49B]/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="timeBucket"
                      value={item.value}
                      checked={selected}
                      onChange={() => setTimeBucket(item.value)}
                      className="sr-only"
                      required
                    />
                    {item.label}
                    {selected && (
                      <span className="ml-1 text-[#A0B49B]">✓</span>
                    )}
                  </label>
                );
              })}
            </div>
          </section>

          <div className="border-t border-[#A0B49B]/15" />

          {/* Note */}
          <section className="sw-section">
            <div className="mb-5">
              <p className="text-[10px] font-bold tracking-[0.3em] text-[#A0B49B]">
                04 — ADDITIONAL DETAILS
              </p>
              <h2 className="mt-2 text-xl font-semibold">
                Anything else we should know?
              </h2>
              <p className="mt-2 text-sm text-[#B9C8C1]">
                This section is optional. Avoid including personal details.
              </p>
            </div>

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={240}
              rows={4}
              placeholder="Share any additional context..."
              className="w-full resize-none rounded-2xl border border-[#526F70]/50 bg-[#101C32]/60 px-4 py-4 text-sm leading-6 text-white outline-none transition-all duration-300 placeholder:text-[#829692] hover:border-[#A0B49B]/60 focus:border-[#A0B49B] focus:ring-2 focus:ring-[#A0B49B]/20"
            />

            <div className="mt-2 flex justify-between text-xs text-[#91AAA3]">
              <span>Maximum 240 characters</span>
              <span className="tabular-nums">{note.length}/240</span>
            </div>
          </section>

          {/* Feedback */}
          {error && (
            <p
              role="alert"
              className="rounded-2xl border border-red-300/30 bg-red-400/10 p-4 text-sm text-red-200"
            >
              {error}
            </p>
          )}

          {message && (
            <div
              role="status"
              className="rounded-2xl border border-[#A0B49B]/40 bg-[#526F70]/25 p-5"
            >
              <p className="font-semibold text-[#D6DED5]">
                ✓ Report submitted
              </p>
              <p className="mt-2 text-sm leading-6 text-[#D6DED5]">
                {message}
              </p>
            </div>
          )}

          {/* Animated button */}
          <button
            type="submit"
            disabled={loading}
            className="sw-submit group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-[#A0B49B] via-[#D6DED5] to-[#91AAA3] px-6 py-4 text-sm font-bold tracking-wide text-[#101C32] shadow-[0_5px_25px_rgba(160,180,155,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(160,180,155,0.35)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            <span className="relative z-10">
              {loading ? "Submitting..." : "Submit anonymously →"}
            </span>
            <span className="sw-button-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          </button>

          <p className="text-center text-xs leading-6 text-[#91AAA3]">
            No name. No email. No phone number.
            <br />
            Your report is handled through our anonymous reporting system.
          </p>
        </form>

        <footer className="mt-8 pb-4 text-center">
          <div className="mx-auto mb-4 h-px w-16 bg-gradient-to-r from-transparent via-[#A0B49B]/60 to-transparent" />
          <p className="text-xs tracking-wide text-[#829692]">
            SILENT WITNESS · Building a more aware campus community.
          </p>
        </footer>
      </div>

      <style jsx>{`
        .sw-aurora {
          will-change: transform;
          animation: swAurora 13s ease-in-out infinite alternate;
        }

        .sw-aurora-two {
          animation-duration: 17s;
          animation-delay: -5s;
        }

        .sw-aurora-three {
          animation-duration: 20s;
          animation-delay: -9s;
        }

        .sw-orb {
          animation: swFloat 7s ease-in-out infinite;
        }

        .sw-delay-one {
          animation-delay: -2s;
        }

        .sw-delay-two {
          animation-delay: -4s;
        }

        .sw-form-enter {
          animation: swEntrance 1s cubic-bezier(.2,.7,.2,1) both;
        }

        .sw-reveal {
          animation: swEntrance 0.8s ease-out both;
        }

        .sw-section {
          animation: swEntrance 0.7s ease-out both;
        }

        .sw-choice {
          transition: transform 250ms ease, border-color 250ms ease,
            background 250ms ease, box-shadow 250ms ease;
        }

        .sw-choice:hover {
          transform: translateY(-3px);
        }

        .sw-choice-selected {
          box-shadow: 0 0 22px rgba(160, 180, 155, 0.2),
            inset 0 0 18px rgba(160, 180, 155, 0.06);
        }

        .sw-button-shine {
          transform: translateX(-180%) skewX(-20deg);
        }

        .sw-submit:hover .sw-button-shine {
          animation: swShine 0.9s ease forwards;
        }

        @keyframes swAurora {
          0% {
            transform: translate3d(-25px, 0, 0) scale(0.95);
          }
          50% {
            transform: translate3d(40px, -35px, 0) scale(1.1);
          }
          100% {
            transform: translate3d(-10px, 35px, 0) scale(1.05);
          }
        }

        @keyframes swFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.35;
          }
          50% {
            transform: translate3d(15px, -30px, 0);
            opacity: 0.9;
          }
        }

        @keyframes swEntrance {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes swShine {
          from {
            transform: translateX(-180%) skewX(-20deg);
          }
          to {
            transform: translateX(450%) skewX(-20deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .sw-aurora,
          .sw-orb,
          .sw-form-enter,
          .sw-reveal,
          .sw-section {
            animation: none !important;
          }

          .sw-choice,
          .sw-submit {
            transition: none !important;
          }
        }
      `}</style>
      <Footer />
    </main>
  );
}
