
import Link from "next/link";
import DoorIntro from "@/components/ui/DoorIntro";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  Eye,
  LockKeyhole,
  Lightbulb,
  Users,
  ChevronRight,
  Navigation,
  HeartHandshake,
} from "lucide-react";
import QuickExit from "@/components/ui/QuickExit";

const steps = [
  {
    number: "01",
    title: "Report privately",
    description:
      "Share a campus incident or safety concern without providing personal identity details.",
    icon: Eye,
  },
  {
    number: "02",
    title: "Build a wider picture",
    description:
      "Eligible reports are combined into broader patterns without exposing individual submissions.",
    icon: Users,
  },
  {
    number: "03",
    title: "Understand the patterns",
    description:
      "Explore published campus safety patterns and become more aware of recurring concerns.",
    icon: Lightbulb,
  },
];

const features = [
  {
    icon: LockKeyhole,
    title: "Private by design",
    description:
      "No student account or personal identity details are required to submit a concern.",
  },
  {
    icon: MapPin,
    title: "Area-based awareness",
    description:
      "Understand recurring concerns through broad campus areas, not precise location tracking.",
  },
  {
    icon: ShieldCheck,
    title: "Collective awareness",
    description:
      "Individual reports remain private. Only eligible aggregated patterns can be published.",
  },
];

const glass =
  "border border-[#A0B49B]/25 bg-[rgba(38,59,80,0.85)] backdrop-blur-xl";

export default function Home() {
  return (
    <main className="relative z-10 min-h-screen overflow-hidden text-[#F1F5F2]">
      <DoorIntro />

      {/* NAVBAR */}
      <header className="relative z-30 border-b border-[#A0B49B]/20">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="" className="h-12 w-auto" />

            <div>
              <p className="text-lg font-bold tracking-wide">
                Silent Witness
              </p>
              <p className="text-[10px] tracking-[0.2em] text-[#D6DED5]/60">
                CAMPUS INCIDENT REPORTING
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-[#F1F5F2]/70 md:flex">
            <Link href="/" className="text-[#A0B49B]">
              Home
            </Link>
            <Link href="/map" className="transition hover:text-[#A0B49B]">
              Campus Map
            </Link>
            <a href="#how-it-works" className="transition hover:text-[#A0B49B]">
              How it works
            </a>
            <a href="#privacy" className="transition hover:text-[#A0B49B]">
              Privacy
            </a>
          </div>

          <details className="relative md:hidden">
            <summary
              aria-label="Open navigation menu"
              className="cursor-pointer list-none rounded-lg border border-[#A0B49B]/30 bg-[#263B50] px-4 py-2 text-xl text-[#A0B49B]"
            >
              ☰
            </summary>

            <div className="absolute right-0 top-12 z-50 flex w-56 flex-col gap-4 rounded-xl border border-[#A0B49B]/30 bg-[#101C32] p-5 text-sm shadow-xl">
              <Link href="/" className="hover:text-[#A0B49B]">
                Home
              </Link>
              <Link href="/map" className="hover:text-[#A0B49B]">
                Campus Map
              </Link>
              <a href="#how-it-works" className="hover:text-[#A0B49B]">
                How it works
              </a>
              <a href="#privacy" className="hover:text-[#A0B49B]">
                Privacy
              </a>

              <Link
                href="/report"
                className="rounded-lg bg-[#A0B49B] px-4 py-3 text-center font-bold text-[#101C32]"
              >
                Report an incident
              </Link>

              <Link
                href="/admin/login"
                className="rounded-lg border border-[#A0B49B]/30 px-4 py-3 text-center font-semibold text-[#A0B49B]"
              >
                Admin Access
              </Link>
            </div>
          </details>

          <div className="flex items-center gap-3">
            <QuickExit />

            <Link
              href="/report"
              className="hidden items-center gap-2 rounded-lg bg-[#A0B49B] px-5 py-3 text-sm font-bold text-[#101C32] transition hover:bg-[#D6DED5] sm:flex"
            >
              Report an incident
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
        <div className="pointer-events-none absolute -left-48 top-0 h-96 w-96 rounded-full bg-[#526F70]/20 blur-[110px]" />

        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#A0B49B]/30 bg-[#263B50]/70 px-4 py-2 text-xs font-medium tracking-wide text-[#D6DED5] backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[#A0B49B]" />
            PRIVATE CAMPUS INCIDENT REPORTING
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Your voice.
            <br />
            Your experience.
            <br />
            <span className="text-[#A0B49B]">
              Your privacy.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#F1F5F2]/75 sm:text-lg">
            A discreet way for the NSUT community to report harassment,
            theft, unsafe spaces and other campus safety concerns.
            Individual reports stay private.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/report"
              className="group flex items-center gap-3 rounded-lg bg-[#A0B49B] px-7 py-4 text-sm font-bold text-[#101C32] shadow-lg shadow-[#101C32]/20 transition hover:-translate-y-1 hover:bg-[#D6DED5]"
            >
              Submit a private report
              <ArrowRight
                size={17}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/map"
              className="flex items-center gap-3 rounded-lg border border-[#A0B49B]/30 bg-[#263B50]/60 px-7 py-4 text-sm font-semibold text-[#F1F5F2] transition hover:border-[#A0B49B]/60 hover:bg-[#263B50]"
            >
              Explore campus patterns
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-3 text-sm text-[#D6DED5]/75">
            <LockKeyhole size={17} className="text-[#A0B49B]" />
            <span>No account required. No public individual reports.</span>
          </div>
        </div>

        {/* CAMPUS PREVIEW */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-[#526F70]/25 via-[#263B50]/20 to-[#A0B49B]/15 blur-2xl" />

          <div className={`relative rounded-2xl p-5 shadow-2xl sm:p-7 ${glass}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs tracking-widest text-[#D6DED5]/65">
                  CAMPUS OVERVIEW
                </p>
                <h2 className="mt-2 text-xl font-semibold">
                  NSUT Dwarka
                </h2>
              </div>

              <div className="rounded-xl border border-[#A0B49B]/20 bg-[#526F70]/30 p-3 text-[#A0B49B]">
                <Navigation size={21} />
              </div>
            </div>

            <div className="relative mt-6 flex h-[300px] items-center justify-center overflow-hidden rounded-xl border border-[#A0B49B]/20 bg-[#101C32]/70">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(#A0B49B 1px, transparent 1px), linear-gradient(90deg, #A0B49B 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              <svg
                viewBox="0 0 420 280"
                className="relative h-full w-full p-4"
                fill="none"
                aria-label="Decorative campus layout illustration, not live incident data"
                role="img"
              >
                <path
                  d="M35 210 L105 170 L170 195 L240 130 L310 155 L385 95"
                  stroke="#A0B49B"
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity=".25"
                />

                <path
                  d="M70 35 L130 90 L190 65 L255 110 L340 45"
                  stroke="#526F70"
                  strokeWidth="9"
                  strokeLinecap="round"
                  opacity=".65"
                />

                <rect x="45" y="75" width="75" height="50" rx="9" fill="#263B50" stroke="#A0B49B" />
                <rect x="155" y="105" width="95" height="65" rx="10" fill="#263B50" stroke="#A0B49B" />
                <rect x="285" y="175" width="75" height="55" rx="9" fill="#263B50" stroke="#526F70" />
                <rect x="280" y="35" width="60" height="45" rx="8" fill="#263B50" stroke="#526F70" />

                <circle cx="192" cy="137" r="7" fill="#A0B49B" />
                <circle cx="192" cy="137" r="17" stroke="#A0B49B" opacity=".5" />
                <circle cx="315" cy="195" r="6" fill="#526F70" />
                <circle cx="82" cy="100" r="6" fill="#A0B49B" />

                <path
                  d="M192 137 L230 83"
                  stroke="#A0B49B"
                  strokeDasharray="4 5"
                />

                <rect x="205" y="45" width="115" height="30" rx="8" fill="#263B50" />
                <text x="215" y="64" fill="#F1F5F2" fontSize="10">
                  Campus area
                </text>
              </svg>

              <div className="absolute bottom-4 left-4 rounded-lg border border-[#A0B49B]/20 bg-[#101C32]/90 px-4 py-3 backdrop-blur">
                <p className="text-[10px] tracking-wider text-[#D6DED5]/60">
                  MAP PREVIEW
                </p>
                <p className="mt-1 text-xs font-medium text-[#F1F5F2]">
                  Illustrative campus layout
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium">
                  Campus safety patterns
                </p>
                <p className="mt-1 text-xs text-[#D6DED5]/65">
                  Explore published aggregated concerns
                </p>
              </div>

              <Link
                href="/map"
                aria-label="Explore campus map"
                className="rounded-lg bg-[#526F70] p-3 text-white transition hover:bg-[#A0B49B] hover:text-[#101C32]"
              >
                <ChevronRight size={19} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-y border-[#A0B49B]/20 bg-[#101C32]/35 px-6 py-20 backdrop-blur-sm lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-xl text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#A0B49B]">
              PRIVATE. SIMPLE. PURPOSEFUL.
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              How Silent Witness works
            </h2>

            <p className="mt-4 leading-7 text-[#F1F5F2]/70">
              A private reporting process that helps build a broader
              understanding of campus safety.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className={`rounded-xl p-7 transition hover:-translate-y-1 hover:border-[#A0B49B]/50 ${glass}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold tracking-widest text-[#D6DED5]/50">
                      {step.number}
                    </span>

                    <div className="rounded-xl border border-[#A0B49B]/20 bg-[#526F70]/30 p-3 text-[#A0B49B]">
                      <Icon size={23} />
                    </div>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#F1F5F2]/70">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRIVACY AND FEATURES */}
      <section
        id="privacy"
        className="px-6 py-20 lg:px-10 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-[#A0B49B]">
              PRIVACY-FIRST BY DESIGN
            </p>

            <h2 className="mt-5 max-w-lg text-3xl font-bold leading-tight sm:text-4xl">
              Your identity isn't the story.
              <span className="text-[#A0B49B]"> The pattern is.</span>
            </h2>

            <p className="mt-5 max-w-lg leading-8 text-[#F1F5F2]/75">
              Silent Witness is designed to let students share concerns
              without public profiles or exposing individual reports.
              Only eligible aggregated patterns are intended for the
              campus map.
            </p>

            <Link
              href="/report"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#A0B49B] transition hover:text-[#D6DED5]"
            >
              Submit a private report
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className={`rounded-xl p-6 transition hover:border-[#A0B49B]/50 ${glass}`}
                >
                  <div className="mb-5 inline-flex rounded-xl border border-[#A0B49B]/20 bg-[#526F70]/30 p-3 text-[#A0B49B]">
                    <Icon size={22} />
                  </div>

                  <h3 className="font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#F1F5F2]/70">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-20 lg:px-10">
        <div className={`mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-2xl p-8 sm:p-12 md:flex-row md:items-center ${glass}`}>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A0B49B]">
              YOUR EXPERIENCE MATTERS
            </p>

            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              You can share a concern privately.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#F1F5F2]/70">
              Help the campus community understand recurring safety
              concerns without making individual reports public.
            </p>
          </div>

          <Link
            href="/report"
            className="flex shrink-0 items-center gap-3 rounded-lg bg-[#A0B49B] px-7 py-4 text-sm font-bold text-[#101C32] transition hover:-translate-y-1 hover:bg-[#D6DED5]"
          >
            Submit a report
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#A0B49B]/20 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="" className="h-8 w-auto" />
            <span className="font-semibold">
              Silent Witness
            </span>
          </div>

          <p className="text-xs text-[#D6DED5]/60">
            A campus safety awareness initiative · NSUT Dwarka
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <p className="flex items-center gap-2 text-xs text-[#D6DED5]/60">
              <HeartHandshake size={15} />
              Built for community awareness
            </p>

            <Link
              href="/admin/login"
              className="group flex items-center gap-2 rounded-lg border border-[#A0B49B]/30 bg-[#263B50]/50 px-4 py-2.5 text-xs font-semibold text-[#A0B49B] transition hover:border-[#A0B49B]/70 hover:bg-[#526F70]/30 hover:text-[#F1F5F2]"
            >
              <ShieldCheck size={15} />
              Admin Access
              <ArrowUpRight
                size={13}
                className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-7xl text-center text-[11px] leading-5 text-[#D6DED5]/50">
          Silent Witness supports safety awareness and does not replace
          emergency services or official campus reporting channels.
        </p>
      </footer>
    </main>
  );
}
