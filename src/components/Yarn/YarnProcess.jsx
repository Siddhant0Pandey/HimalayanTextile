import React, { useState } from "react";
import Reveal from "../common/Reveal";

const processSteps = [
  {
    id: 1,
    title: "Raw Material Sourcing",
    description:
      "Premium natural fibers from certified organic farms, ensuring sustainability and quality.",
    details: [
      "Organic cotton from certified farms",
      "Sustainable wool from ethical suppliers",
      "Bamboo fibers for eco-friendly options",
      "Quality testing at source",
    ],
    duration: "2-3 weeks",
  },
  {
    id: 2,
    title: "Fiber Processing",
    description:
      "Advanced cleaning and preparation techniques that preserve natural fiber properties.",
    details: [
      "Gentle washing and scouring",
      "Natural drying processes",
      "Fiber grading and sorting",
      "Quality control checks",
    ],
    duration: "1-2 weeks",
  },
  {
    id: 3,
    title: "Carding & Alignment",
    description:
      "Specialized machinery aligns fibers in parallel formation for consistent yarn.",
    details: [
      "Automated carding systems",
      "Fiber alignment verification",
      "Blend consistency monitoring",
      "Pre-spinning preparation",
    ],
    duration: "3-5 days",
  },
  {
    id: 4,
    title: "Spinning Excellence",
    description:
      "State-of-the-art spinning technology transforms fibers into premium yarn.",
    details: [
      "High-speed spinning frames",
      "Tension control systems",
      "Twist optimization",
      "Continuous quality monitoring",
    ],
    duration: "1-2 weeks",
  },
  {
    id: 5,
    title: "Quality Assurance",
    description:
      "Rigorous testing ensures every batch meets strict standards for performance.",
    details: [
      "Tensile strength testing",
      "Color fastness verification",
      "Thickness consistency check",
      "Final quality certification",
    ],
    duration: "2-3 days",
  },
];

function YarnProcess() {
  const [activeStep, setActiveStep] = useState(0);
  const current = processSteps[activeStep];

  return (
    <section className="py-20 md:py-28 bg-[#F3EFE6]">
      <div className="editorial-container">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
              5-Stage Workflow
            </p>
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold text-[#14261C] mb-3">
              From Fiber to Yarn
            </h2>
            <p className="text-base text-[#525E56]">
              A refined 5-step process transforming natural fibers into premium
              yarn through precision and care.
            </p>
          </div>
        </Reveal>

        {/* Stepper Controls */}
        <div
          className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10"
          role="tablist"
          aria-label="Yarn manufacturing stages"
        >
          {processSteps.map((step, index) => {
            const active = activeStep === index;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveStep(index)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? "bg-[#14261C] text-[#FBF9F5] border-[#14261C] shadow-md"
                    : "bg-[#FBF9F5] text-[#18201B] border-[#E6DFD1] hover:border-[#1B6B42]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono text-xs ${
                      active ? "text-[#B88A44]" : "text-[#1B6B42]"
                    }`}
                  >
                    0{step.id}
                  </span>
                  <span
                    className={`text-[11px] ${
                      active ? "text-[#FBF9F5]/70" : "text-[#525E56]"
                    }`}
                  >
                    {step.duration}
                  </span>
                </div>
                <p className="font-serif-display text-lg font-semibold leading-snug">
                  {step.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Step Card */}
        <div className="rounded-3xl bg-[#FBF9F5] border border-[#E6DFD1] p-8 md:p-12 shadow-xs">
          <div className="max-w-3xl space-y-4 mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B88A44]">
              Stage 0{current.id} · {current.duration}
            </span>
            <h3 className="font-serif-display text-3xl font-semibold text-[#14261C]">
              {current.title}
            </h3>
            <p className="text-base text-[#525E56] leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {current.details.map((detail) => (
              <div
                key={detail}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#E8F2EC] border border-[#1B6B42]/15 text-sm font-medium text-[#14261C]"
              >
                <span className="w-2 h-2 rounded-full bg-[#1B6B42] shrink-0" />
                <span>{detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default YarnProcess;
