import Link from "next/link";
import { ArrowUpRight, MapPin, Navigation } from "lucide-react";

export default function CampusPreview() {
  return (
    <section className="bg-[#EEE9F4] px-6 py-20 text-[#29213D] lg:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-[#C16B9F]">
            YOUR CAMPUS, IN CONTEXT
          </p>

          <h2 className="mt-5 max-w-lg text-4xl font-semibold leading-tight sm:text-5xl">
            Understand the spaces we share.
          </h2>

          <p className="mt-5 max-w-lg text-base leading-8 text-[#51416D]/75">
            Explore the NSUT campus and discover published, aggregated
            safety concerns when enough reports exist to protect privacy.
          </p>

          <Link
            href="/map"
            className="mt-8 inline-flex items-center gap-2 border-b border-[#C16B9F] pb-2 text-sm font-semibold text-[#A64F83] transition hover:text-[#29213D]"
          >
            Explore campus map
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-[#51416D]/10 bg-[#F8F5FC] p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#9871D0]">
                CAMPUS OVERVIEW
              </p>
              <h3 className="mt-2 text-xl font-semibold">NSUT Dwarka</h3>
            </div>

            <div className="rounded-full bg-[#EDE7F5] p-3 text-[#9871D0]">
              <Navigation size={20} />
            </div>
          </div>

          <div className="relative mt-6 flex h-[280px] items-center justify-center overflow-hidden rounded-2xl bg-[#E8E1F0]">
            <svg
              viewBox="0 0 420 280"
              className="h-full w-full p-4"
              fill="none"
              role="img"
              aria-label="Illustrative campus layout, not a geographic map"
            >
              <path
                d="M25 190 L110 145 L185 180 L265 110 L385 145"
                stroke="#9871D0"
                strokeWidth="15"
                strokeLinecap="round"
                opacity=".35"
              />

              <path
                d="M55 40 L125 95 L220 60 L330 85"
                stroke="#C16B9F"
                strokeWidth="10"
                strokeLinecap="round"
                opacity=".3"
              />

              <rect x="35" y="80" width="85" height="55" rx="10" fill="#51416D" />
              <rect x="155" y="105" width="105" height="65" rx="10" fill="#9871D0" />
              <rect x="290" y="175" width="85" height="55" rx="10" fill="#6BA9E5" />
              <rect x="285" y="30" width="65" height="45" rx="9" fill="#C16B9F" />

              <circle cx="205" cy="137" r="7" fill="#F18A91" />
              <circle cx="205" cy="137" r="17" stroke="#F18A91" opacity=".7" />

              <g fill="#29213D" fontSize="10" fontWeight="500">
                <text x="42" y="151">Campus area</text>
                <text x="166" y="185">Academic</text>
              </g>
            </svg>

            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl bg-white/90 px-4 py-3 text-xs text-[#51416D] shadow-sm">
              <MapPin size={15} className="text-[#C16B9F]" />
              Illustrative campus layout
            </div>
          </div>

          <p className="mt-4 text-xs leading-5 text-[#51416D]/55">
            This illustration is for visual representation only. It does not
            display live locations or real safety reports.
          </p>
        </div>
      </div>
    </section>
  );
}