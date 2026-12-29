
import Link from "next/link";
import { ShieldCheck, ArrowUpRight, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="relative z-30 border-b border-[#F8F5FC]/10">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-12">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C16B9F]/40 bg-[#C16B9F]/10 text-[#E6A5C9] transition group-hover:bg-[#C16B9F]/20">
            <ShieldCheck size={20} strokeWidth={1.7} />
          </div>

          <div>
            <span className="block text-[17px] font-semibold tracking-tight text-[#F8F5FC]">
              silent witness
            </span>
            <span className="mt-0.5 block text-[9px] tracking-[0.22em] text-[#F8F5FC]/40">
              NSUT · CAMPUS SAFETY
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          <Link href="/" className="text-sm text-[#F8F5FC]">
            Home
          </Link>
          <Link
            href="/map"
            className="text-sm text-[#F8F5FC]/55 transition hover:text-[#F8F5FC]"
          >
            Campus map
          </Link>
          <a
            href="#how-it-works"
            className="text-sm text-[#F8F5FC]/55 transition hover:text-[#F8F5FC]"
          >
            How it works
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/report"
            className="hidden items-center gap-2 border-b border-[#C16B9F] pb-1 text-sm font-medium text-[#E6A5C9] transition hover:text-[#F8F5FC] sm:flex"
          >
            Share a concern
            <ArrowUpRight size={15} />
          </Link>

          <button
            type="button"
            aria-label="Menu"
            className="rounded-full border border-white/15 p-2 text-white md:hidden"
          >
            <Menu size={19} />
          </button>
        </div>
      </nav>
    </header>
  );
}
