import Link from "next/link";
import { ShieldCheck, HeartHandshake } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#51416D]/15 bg-[#29213D] px-6 py-10 text-[#F8F5FC]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
        <Link href="/" className="flex items-center gap-3">
          <ShieldCheck size={25} className="text-[#C16B9F]" />
          <div>
            <p className="font-semibold">Silent Witness</p>
            <p className="mt-1 text-[10px] tracking-[0.18em] text-white/45">
              NSUT · CAMPUS SAFETY
            </p>
          </div>
        </Link>

        <div className="flex flex-wrap gap-6 text-sm text-white/55">
          <Link href="/" className="transition hover:text-white">Home</Link>
          <Link href="/map" className="transition hover:text-white">Campus map</Link>
          <Link href="/report" className="transition hover:text-white">Share a concern</Link>
        </div>

        <p className="flex items-center gap-2 text-xs text-white/45">
          <HeartHandshake size={16} className="text-[#C16B9F]" />
          Built for community awareness
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5">
        <p className="text-center text-[11px] leading-5 text-white/35">
          Silent Witness supports safety awareness and does not replace
          emergency services or official campus reporting channels.
        </p>
      </div>
    </footer>
  );
}