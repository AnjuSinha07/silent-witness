import Link from "next/link";
import { ShieldCheck, LockKeyhole, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#526F70]/20 bg-[#101C32]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#A0B49B]" />
            <span className="font-semibold tracking-wide text-[#F1F5F2]">
              SILENT WITNESS
            </span>
          </div>

          <p className="mt-2 text-xs text-[#D6DED5]/50">
            Turning individual safety concerns into collective awareness.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm">
          <div className="flex items-center gap-2 text-[#D6DED5]/50">
            <LockKeyhole size={14} />
            Privacy First
          </div>

          <Link
            href="/admin/login"
            className="flex items-center gap-1.5 text-[#A0B49B] transition hover:text-white"
          >
            Admin Access
            <ArrowUpRight size={14} />
          </Link>
        </div>

      </div>

      <div className="border-t border-[#526F70]/10 py-4 text-center text-xs text-[#D6DED5]/40">
        © 2026 Silent Witness. Built for a safer campus.
      </div>
    </footer>
  );
}