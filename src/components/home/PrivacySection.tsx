import { LockKeyhole, Users, ShieldCheck } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Tag from "../ui/Tag";

const principles = [
  {
    icon: LockKeyhole,
    title: "No public profiles",
    description:
      "Students can submit concerns without creating a public account or identity.",
  },
  {
    icon: Users,
    title: "Patterns, not individuals",
    description:
      "The public map displays eligible aggregated patterns rather than individual reports.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy built into the design",
    description:
      "Reports are grouped by area and time, with a minimum reporting threshold before patterns appear.",
  },
];

export default function PrivacySection() {
  return (
    <section
      id="privacy"
      className="bg-[#EEE9F4] px-6 py-24 text-[#29213D] lg:px-12"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <Tag>PRIVACY FIRST BY DESIGN</Tag>

          <div className="mt-7">
            <SectionHeading
              title="Anonymity is structural, not a setting."
              description="Silent Witness is designed to focus on recurring campus safety patterns, not on identifying the people who report them."
            />
          </div>

          <p className="mt-6 max-w-lg text-sm leading-7 text-[#51416D]/65">
            Individual submissions are not displayed publicly. The campus
            map is intended to show only aggregated information that meets
            the platform's privacy threshold.
          </p>
        </div>

        <div className="space-y-9">
          {principles.map((principle, index) => {
            const Icon = principle.icon;

            return (
              <article key={principle.title} className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#9871D0]">
                  <Icon size={21} />
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold tracking-widest text-[#C16B9F]">
                    0{index + 1}
                  </p>

                  <h3 className="text-lg font-semibold">
                    {principle.title}
                  </h3>

                  <p className="mt-2 max-w-md text-sm leading-7 text-[#51416D]/70">
                    {principle.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}