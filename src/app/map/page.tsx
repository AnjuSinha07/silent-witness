"use client";

import dynamic from "next/dynamic";

const CampusMap = dynamic(
  () => import("@/components/map/CampusMap"),
  { ssr: false }
);

export default function MapPage() {
  return (
    <main className="min-h-screen bg-[#101C32] px-4 py-10 text-[#F1F5F2] sm:px-8">
      <div className="mx-auto max-w-7xl">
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