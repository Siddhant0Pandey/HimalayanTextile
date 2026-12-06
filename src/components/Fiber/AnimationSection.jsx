import React from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "../common/Reveal";

const stages = [
  {
    step: "01",
    label: "Raw Harvest",
    url: "/assets/img/Fiber/raw01.png",
    alt: "Starting point of the natural fiber process",
  },
  {
    step: "02",
    label: "Process & Degumming",
    url: "/assets/img/Fiber/raw02.png",
    alt: "Middle stage of cleaning and separating natural fibers",
  },
  {
    step: "03",
    label: "Refined Result",
    url: "/assets/img/Fiber/raw03.png",
    alt: "Final combed natural fiber ready for spinning",
  },
];

const AnimationSection = () => {
  return (
    <section className="py-16 md:py-20 bg-[#F3EFE6] border-b border-[#E6DFD1]">
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
            {stages.map((stage, idx) => (
              <React.Fragment key={stage.step}>
                <div className="w-full max-w-xs bg-[#FBF9F5] border border-[#E6DFD1] rounded-2xl p-4 text-center shadow-xs">
                  <div className="aspect-square rounded-xl overflow-hidden bg-[#E8F2EC] mb-4">
                    <img
                      src={stage.url}
                      alt={stage.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="font-mono text-xs text-[#B88A44]">
                    Stage {stage.step}
                  </span>
                  <h3 className="font-serif-display text-xl font-semibold text-[#14261C] mt-0.5">
                    {stage.label}
                  </h3>
                </div>

                {idx < stages.length - 1 && (
                  <div
                    className="flex items-center justify-center text-[#1B6B42] rotate-90 md:rotate-0 shrink-0"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default AnimationSection;
