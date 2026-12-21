import React from "react";
import { Leaf, Droplets, Wind, Layers } from "lucide-react";
import Reveal from "../common/Reveal";

const processSteps = [
  {
    name: "Raw Fiber",
    image: "/assets/img/Fiber/rawfiber.png",
    story:
      "High in the Himalayas, natural fiber grows naturally in pristine mountain conditions.",
    icon: Leaf,
    step: "01",
  },
  {
    name: "Degummed",
    image: "/assets/img/extra/degummed.png",
    story:
      "Traditional water processing removes natural impurities while preserving fiber strength.",
    icon: Droplets,
    step: "02",
  },
  {
    name: "Yarn",
    image: "/assets/img/yarn/rawyarn.png",
    story:
      "Ancient spinning techniques transform clean fibers into strong, durable threads.",
    icon: Wind,
    step: "03",
  },
  {
    name: "Fabric",
    image: "/assets/img/fabric/fabric.png",
    story:
      "Master weavers craft sustainable textiles using generations of inherited wisdom.",
    icon: Layers,
    step: "04",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20 md:py-28 bg-[#F3EFE6] border-b border-[#E6DFD1]">
      <div className="editorial-container">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
              Our Craft Lineage
            </p>
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold text-[#14261C] leading-tight">
              From Mountain to Market
            </h2>
            <p className="mt-3 text-[#525E56] text-base md:text-lg">
              A journey through ancient wisdom and modern sustainability
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, index) => {
            const StepIcon = step.icon;
            return (
              <Reveal key={step.name} delay={index * 90} className="h-full">
                <article className="group h-full bg-[#FBF9F5] border border-[#E6DFD1] rounded-2xl overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E6DFD1]">
                    <img
                      src={step.image}
                      alt={step.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#14261C]/90 text-[#FBF9F5] font-mono text-xs font-medium">
                      {step.step}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2.5 mb-2.5 min-h-8">
                      <StepIcon
                        className="w-4 h-4 text-[#1B6B42] shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="font-serif-display text-2xl font-semibold text-[#14261C]">
                        {step.name}
                      </h3>
                    </div>
                    <p className="text-sm text-[#525E56] leading-relaxed">
                      {step.story}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
