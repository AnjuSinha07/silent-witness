
"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowLeft } from "lucide-react";

const CampusMap = dynamic(
  () => import("@/components/map/CampusMap"),
  { ssr: false }
);

export default function MapPage() {
  return (
    <main className="min-h-screen bg-[#101C32] px-4 py-10 text-[#F1F5F2] sm:px-8">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-lg border border-[#A0B49B]/30 bg-[#263B50]/70 px-4 py-2.5 text-sm font-medium text-[#A0B49B] transition hover:border-[#A0B49B] hover:bg-[#263B50] hover:text-[#F1F5F2]"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <h1 className="text-3xl font-bold sm:text-4xl">
          NSUT Campus Map
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#D6DED5]/70">
          Explore campus areas and view published, aggregated safety concerns.
          Individual reports and precise incident locations are never displayed.
        </p>

        <div className="mt-8">
          <CampusMap />
        </div>

      </div>
    </main>
  );
}
