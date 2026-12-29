
"use client";

import { useState } from "react";
import {
  ReportCategory,
  TimeBucket,
  ReportResponse,
} from "@/lib/types";
import { CAMPUS_AREAS } from "@/lib/campus-areas";

const categories: { value: ReportCategory; label: string; description: string }[] = [
  {
    value: "poor_lighting",
    label: "Poor lighting",
    description: "Dark or poorly lit areas",
  },
  {
    value: "harassment",
    label: "Harassment",
    description: "Harassment or concerning behaviour",
  },
  {
    value: "theft_snatching",
    label: "Theft / Snatching",
    description: "Theft or snatching concerns",
  },
  {
    value: "unsafe_public_space",
    label: "Unsafe public space",
    description: "Places that feel unsafe",
  },
  {
    value: "other",
    label: "Other",
    description: "Any other safety concern",
  },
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
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          category,
          areaId,
          timeBucket,
          ...(note.trim() ? { note: note.trim() } : {}),
        }),
      });

      // Check whether the server returned JSON before parsing it.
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
    <main className="min-h-screen bg-[#101d27] px-4 py-10 text-[#edf3ef] sm:px-6">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <header className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-[#91b8a9]">
            SILENT WITNESS
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Your voice matters.
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#aabbb8]">
            Share a campus safety concern anonymously.
            Every report helps make our campus more aware.
          </p>
        </header>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-3xl border border-[#344b50] bg-[#192a34] p-5 shadow-2xl shadow-black/20 sm:p-9"
        >

          {/* Category */}
          <section>
            <div className="mb-4">
              <p className="text-xs font-semibold tracking-widest text-[#83b4a5]">
                01 — THE CONCERN
              </p>
              <h2 className="mt-2 text-xl font-semibold">
                What happened?
              </h2>
              <p className="mt-1 text-sm text-[#aabbb8]">
                Select the category that best describes your concern.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {categories.map((item) => (
                <label
                  key={item.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                    category === item.value
                      ? "border-[#82b5a3] bg-[#29443f]"
                      : "border-[#3a5056] bg-[#1d3039] hover:border-[#718f88]"
                  }`}
                >
                  <input
                    type="radio"
                    name="category"
                    value={item.value}
                    checked={category === item.value}
                    onChange={() => setCategory(item.value)}
                    className="mt-1 accent-[#91b8a9]"
                    required
                  />

                  <span>
                    <span className="block text-sm font-medium">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-xs text-[#aabbb8]">
                      {item.description}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          <div className="border-t border-[#344b50]" />

          {/* Campus area */}
          <section>
            <div className="mb-4">
              <p className="text-xs font-semibold tracking-widest text-[#83b4a5]">
                02 — THE LOCATION
              </p>
              <h2 className="mt-2 text-xl font-semibold">
                Where did it happen?
              </h2>
              <p className="mt-1 text-sm text-[#aabbb8]">
                Choose the approximate campus area.
              </p>
            </div>

            <select
              value={areaId}
              onChange={(e) => setAreaId(e.target.value)}
              required
              className="w-full rounded-xl border border-[#3a5056] bg-[#1d3039] px-4 py-3 text-sm text-[#edf3ef] outline-none transition focus:border-[#91b8a9]"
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
          </section>

          <div className="border-t border-[#344b50]" />

          {/* Time */}
          <section>
            <div className="mb-4">
              <p className="text-xs font-semibold tracking-widest text-[#83b4a5]">
                03 — THE TIME
              </p>
              <h2 className="mt-2 text-xl font-semibold">
                When did it happen?
              </h2>
              <p className="mt-1 text-sm text-[#aabbb8]">
                Select a broad time period.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {timeBuckets.map((item) => (
                <label
                  key={item.value}
                  className={`cursor-pointer rounded-xl border px-3 py-4 text-center text-sm transition ${
                    timeBucket === item.value
                      ? "border-[#82b5a3] bg-[#29443f] text-white"
                      : "border-[#3a5056] bg-[#1d3039] text-[#c4d1cc] hover:border-[#718f88]"
                  }`}
                >
                  <input
                    type="radio"
                    name="timeBucket"
                    value={item.value}
                    checked={timeBucket === item.value}
                    onChange={() => setTimeBucket(item.value)}
                    className="sr-only"
                    required
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </section>

          <div className="border-t border-[#344b50]" />

          {/* Optional note */}
          <section>
            <div className="mb-4">
              <p className="text-xs font-semibold tracking-widest text-[#83b4a5]">
                04 — ADDITIONAL DETAILS
              </p>
              <h2 className="mt-2 text-xl font-semibold">
                Anything else we should know?
              </h2>
              <p className="mt-1 text-sm text-[#aabbb8]">
                This section is optional. Avoid including personal details.
              </p>
            </div>

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={240}
              rows={4}
              placeholder="Share any additional context..."
              className="w-full resize-none rounded-xl border border-[#3a5056] bg-[#1d3039] px-4 py-3 text-sm text-white outline-none placeholder:text-[#829692] focus:border-[#91b8a9]"
            />

            <p className="mt-2 text-right text-xs text-[#91aaa3]">
              {note.length}/240 characters
            </p>
          </section>

          {/* Feedback */}
          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200"
            >
              {error}
            </p>
          )}

          {message && (
            <p
              role="status"
              className="rounded-xl border border-[#82b5a3]/40 bg-[#29443f] p-4 text-sm text-[#d8eee3]"
            >
              {message}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#91b8a9] px-6 py-4 text-sm font-semibold text-[#12252a] transition hover:bg-[#a8cabb] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit anonymously"}
          </button>

          <p className="text-center text-xs leading-5 text-[#91aaa3]">
            No name. No email. No phone number.
            <br />
            Your report is handled through our anonymous reporting system.
          </p>
        </form>

        <p className="mt-6 text-center text-xs text-[#829692]">
          Silent Witness · Building a more aware campus community.
        </p>
      </div>
    </main>
  );
}
