import Button from "../ui/Button";

export default function FinalCTA() {
  return (
    <section className="bg-[#F8F5FC] px-6 py-20 text-[#29213D] lg:px-12">
      <div className="mx-auto max-w-7xl overflow-hidden bg-[#29213D] px-8 py-14 text-white sm:px-14 sm:py-16">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E6A5C9]">
              YOUR VOICE MATTERS
            </p>

            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight sm:text-4xl">
              A more aware campus starts with all of us.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/60">
              Sharing a concern can help the community recognise
              recurring safety patterns and understand the spaces we share.
            </p>
          </div>

          <div>
            <Button href="/report">Share a concern</Button>
          </div>
        </div>
      </div>
    </section>
  );
}