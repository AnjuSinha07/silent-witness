
import Link from "next/link";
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

const steps = [
  {
    number: "01",
    title: "Report",
    description:
      "Share a campus safety concern without providing personal identity details.",
    icon: Eye,
    color: "#C16B9F",
  },
  {
    number: "02",
    title: "Aggregate",
    description:
      "Reports are validated and combined into broader safety patterns.",
    icon: Users,
    color: "#9871D0",
  },
  {
    number: "03",
    title: "Understand",
    description:
      "Explore published patterns to become more aware of campus safety.",
    icon: Lightbulb,
    color: "#6BA9E5",
  },
];

const features = [
  {
    icon: LockKeyhole,
    title: "Privacy-first reporting",
    description:
      "No account is required to submit a campus safety concern.",
  },
  {
    icon: MapPin,
    title: "Campus-wide awareness",
    description:
      "Understand recurring concerns through aggregated location-based patterns.",
  },
  {
    icon: ShieldCheck,
    title: "Community-driven",
    description:
      "Make safety awareness a shared responsibility across the campus.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#29213D] text-[#F8F5FC]">
      {/* NAVBAR */}
      <header className="relative z-20 border-b border-white/10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#C16B9F] via-[#9871D0] to-[#6BA9E5]">
              <ShieldCheck size={23} className="text-white" />
            </div>
            <div>
              <p className="text-lg font-bold tracking-wide">
                Silent Witness
              </p>
              <p className="text-[10px] tracking-[0.2em] text-white/50">
                CAMPUS SAFETY
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-9 text-sm text-white/65 md:flex">
            <Link href="/" className="text-white">
              Home
            </Link>
            <Link href="/map" className="transition hover:text-white">
              Campus Map
            </Link>
            <a href="#how-it-works" className="transition hover:text-white">
              How it works
            </a>
            <a href="#privacy" className="transition hover:text-white">
              Privacy
            </a>
          </div>

          <Link
            href="/report"
            className="flex items-center gap-2 rounded-full bg-[#F8F5FC] px-5 py-3 text-sm font-semibold text-[#29213D] transition hover:bg-[#E8D9F3]"
          >
            Report a concern
            <ArrowUpRight size={16} />
          </Link>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
        <div className="pointer-events-none absolute -left-48 top-0 h-96 w-96 rounded-full bg-[#9871D0]/10 blur-[100px]" />
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#C16B9F]/30 bg-[#C16B9F]/10 px-4 py-2 text-xs font-medium tracking-wide text-[#E9A6CB]">
            <span className="h-2 w-2 rounded-full bg-[#C16B9F]" />
            A SAFER CAMPUS STARTS WITH AWARENESS
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Your campus.
            <br />
            Your voice.
            <br />
            <span className="bg-gradient-to-r from-[#C16B9F] via-[#9871D0] to-[#6BA9E5] bg-clip-text text-transparent">
              Shared safety.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-white/60 sm:text-lg">
            A privacy-first platform to report campus safety concerns
            and understand patterns that matter to the NSUT community.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/report"
              className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-[#C16B9F] to-[#9871D0] px-7 py-4 text-sm font-semibold shadow-lg shadow-[#9871D0]/20 transition hover:-translate-y-1"
            >
              Report anonymously
              <ArrowRight
                size={17}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/map"
              className="flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold transition hover:border-white/30 hover:bg-white/10"
            >
              Explore campus map
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-3 text-sm text-white/45">
            <LockKeyhole size={17} className="text-[#C16B9F]" />
            <span>Designed with privacy at its core.</span>
          </div>
        </div>

        {/* DECORATIVE MAP PREVIEW */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-[#C16B9F]/20 via-[#9871D0]/10 to-[#6BA9E5]/20 blur-2xl" />

          <div className="relative rounded-[2rem] border border-white/10 bg-[#393052] p-5 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs tracking-widest text-white/40">
                  CAMPUS OVERVIEW
                </p>
                <h2 className="mt-2 text-xl font-semibold">
                  NSUT Dwarka
                </h2>
              </div>
              <div className="rounded-xl bg-[#51416D] p-3 text-[#CBA8EC]">
                <Navigation size={21} />
              </div>
            </div>

            <div className="relative mt-6 flex h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#302844]">
              <div className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(#9871D0 1px, transparent 1px), linear-gradient(90deg, #9871D0 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              <svg
                viewBox="0 0 420 280"
                className="relative h-full w-full p-4"
                fill="none"
                aria-label="Decorative illustration of a campus layout, not live campus map data"
                role="img"
              >
                <path
                  d="M35 210 L105 170 L170 195 L240 130 L310 155 L385 95"
                  stroke="#6BA9E5"
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity=".25"
                />
                <path
                  d="M70 35 L130 90 L190 65 L255 110 L340 45"
                  stroke="#9871D0"
                  strokeWidth="9"
                  strokeLinecap="round"
                  opacity=".2"
                />
                <rect x="45" y="75" width="75" height="50" rx="9" fill="#51416D" stroke="#9871D0" />
                <rect x="155" y="105" width="95" height="65" rx="10" fill="#51416D" stroke="#C16B9F" />
                <rect x="285" y="175" width="75" height="55" rx="9" fill="#51416D" stroke="#6BA9E5" />
                <rect x="280" y="35" width="60" height="45" rx="8" fill="#51416D" stroke="#9871D0" />

                <circle cx="192" cy="137" r="7" fill="#F18A91" />
                <circle cx="192" cy="137" r="17" stroke="#F18A91" opacity=".5" />
                <circle cx="315" cy="195" r="6" fill="#6BA9E5" />
                <circle cx="82" cy="100" r="6" fill="#C16B9F" />

                <path d="M192 137 L230 83" stroke="#F18A91" strokeDasharray="4 5" />
                <rect x="205" y="45" width="115" height="30" rx="8" fill="#51416D" />
                <text x="215" y="64" fill="#F8F5FC" fontSize="10">Campus area</text>
              </svg>

              <div className="absolute bottom-4 left-4 rounded-xl border border-white/10 bg-[#29213D]/90 px-4 py-3 backdrop-blur">
                <p className="text-[10px] tracking-wider text-white/45">
                  MAP PREVIEW
                </p>
                <p className="mt-1 text-xs font-medium text-white/80">
                  Campus layout illustration
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium">Explore campus awareness</p>
                <p className="mt-1 text-xs text-white/45">
                  View published aggregated patterns
                </p>
              </div>
              <Link
                href="/map"
                aria-label="Explore campus map"
                className="rounded-full bg-[#51416D] p-3 transition hover:bg-[#9871D0]"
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
        className="border-y border-white/10 bg-[#332A49] px-6 py-20 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-xl text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#C16B9F]">
              SIMPLE. PURPOSEFUL. COMMUNITY-DRIVEN.
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              How Silent Witness works
            </h2>
            <p className="mt-4 leading-7 text-white/50">
              Turning individual concerns into a broader understanding
              of campus safety.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="rounded-2xl border border-white/10 bg-[#393052] p-7 transition hover:-translate-y-1 hover:border-white/20"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold tracking-widest text-white/30">
                      {step.number}
                    </span>
                    <div
                      className="rounded-xl p-3"
                      style={{ backgroundColor: `${step.color}20`, color: step.color }}
                    >
                      <Icon size={23} />
                    </div>
                  </div>
                  <h3 className="mt-7 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/50">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRIVACY AND FEATURES */}
      <section id="privacy" className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-[#C16B9F]">
              PRIVACY-FIRST BY DESIGN
            </p>
            <h2 className="mt-5 max-w-lg text-3xl font-bold leading-tight sm:text-4xl">
              Your identity isn't the story.
              <span className="text-[#CBA8EC]"> The pattern is.</span>
            </h2>
            <p className="mt-5 max-w-lg leading-8 text-white/55">
              Silent Witness is designed to let students share concerns
              without creating public profiles or exposing individual
              reports. Only eligible aggregated patterns are intended
              for the campus map.
            </p>
            <Link
              href="/report"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#E9A6CB] transition hover:text-white"
            >
              Share a concern
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-[#393052] p-6"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-[#51416D] p-3 text-[#CBA8EC]">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/50">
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
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-3xl border border-white/10 bg-gradient-to-r from-[#51416D] via-[#49365E] to-[#393052] p-8 sm:p-12 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#E9A6CB]">
              YOUR VOICE MATTERS
            </p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Help build a more aware campus.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/55">
              Sharing a concern can help the community understand
              recurring safety patterns.
            </p>
          </div>

          <Link
            href="/report"
            className="flex shrink-0 items-center gap-3 rounded-full bg-[#F8F5FC] px-7 py-4 text-sm font-semibold text-[#29213D] transition hover:-translate-y-1 hover:bg-white"
          >
            Report a concern
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <ShieldCheck size={23} className="text-[#C16B9F]" />
            <span className="font-semibold">Silent Witness</span>
          </div>

          <p className="text-xs text-white/40">
            A campus safety awareness initiative · NSUT Dwarka
          </p>

          <p className="flex items-center gap-2 text-xs text-white/40">
            <HeartHandshake size={15} />
            Built for community awareness
          </p>
        </div>

        <p className="mx-auto mt-6 max-w-7xl text-center text-[11px] leading-5 text-white/30">
          Silent Witness supports safety awareness and does not replace
          emergency services or official campus reporting channels.
        </p>
      </footer>
    </main>
  );
}
