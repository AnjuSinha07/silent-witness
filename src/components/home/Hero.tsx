import Button from "../ui/Button";
import Tag from "../ui/Tag";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F8F5FC] px-6 py-20 text-[#29213D] lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <Tag>NSUT · CAMPUS SAFETY</Tag>

          <h1 className="mt-8 max-w-xl text-5xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            A safer campus begins with
            <span className="text-[#C16B9F]"> being heard.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#51416D]/75 sm:text-lg">
            A space for the NSUT community to share safety concerns,
            recognise recurring patterns, and build greater awareness
            across campus.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/report">Share a concern</Button>

            <Button href="/map" variant="secondary">
              Explore campus
            </Button>
          </div>

          <p className="mt-8 text-sm text-[#51416D]/60">
            <span className="mr-2 text-[#C16B9F]">✳</span>
            Privacy-first. Community-focused.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#E8D9F3] blur-3xl" />
          <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-[#F2DCEB] blur-3xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-[#51416D]/10 bg-[#EDE7F5] p-5 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#9871D0]">
                  A SHARED SPACE
                </p>
                <h2 className="mt-2 text-xl font-semibold">
                  Every concern matters.
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#C16B9F]">
                ✳
              </div>
            </div>

            <div className="mt-8 flex min-h-[260px] flex-col justify-between rounded-2xl bg-[#393052] p-6 text-white">
              <span className="text-xs tracking-[0.2em] text-white/50">
                SILENT WITNESS
              </span>

              <div>
                <p className="max-w-xs text-3xl font-medium leading-tight">
                  A community that listens is a community that grows safer.
                </p>
                <div className="mt-6 h-1 w-16 rounded-full bg-[#C16B9F]" />
              </div>

              <p className="text-xs text-white/50">
                NSUT Dwarka · Campus awareness
              </p>
            </div>

            <p className="mt-5 text-sm leading-6 text-[#51416D]/65">
              Turning individual voices into a clearer picture of
              campus safety.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}