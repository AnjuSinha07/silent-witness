import { Eye, Layers3, Lightbulb } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

const steps = [
  {
    number: "01",
    icon: Eye,
    title: "Speak up",
    description:
      "Share a campus safety concern without creating a public identity or profile.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Patterns emerge",
    description:
      "Eligible reports are grouped into broader patterns, with privacy safeguards.",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Stay aware",
    description:
      "Explore published patterns and make more informed decisions around campus.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[#F8F5FC] px-6 py-24 text-[#29213D] lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <SectionHeading
            eyebrow="FROM INDIVIDUAL VOICES TO SHARED AWARENESS"
            title="How Silent Witness works"
            description="A simple process that helps turn individual concerns into a broader understanding of campus safety."
          />
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article key={step.number} className="relative">
                <div className="mb-7 flex items-center gap-4">
                  <span className="text-sm font-semibold tracking-widest text-[#C16B9F]">
                    {step.number}
                  </span>
                  <div className="h-px flex-1 bg-[#51416D]/15" />
                  <Icon size={22} className="text-[#9871D0]" />
                </div>

                <h3 className="text-2xl font-semibold">{step.title}</h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-[#51416D]/70">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}