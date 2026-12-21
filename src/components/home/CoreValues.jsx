import React from "react";
import Reveal from "../common/Reveal";

const coreValues = [
  {
    num: "01",
    title: "Ethical Practice",
    description:
      "Fair wages, safe ateliers, and long-term partnerships with rural Himalayan farming and weaving communities.",
  },
  {
    num: "02",
    title: "Best Quality",
    description:
      "Every batch of fiber, yarn, and woven yardage is graded for strength, natural luster, and enduring tactile feel.",
  },
  {
    num: "03",
    title: "Green Commitment",
    description:
      "Botanical dyes, minimal water footprints, and 100% biodegradable natural materials with zero synthetic shortcuts.",
  },
  {
    num: "04",
    title: "Innovation",
    description:
      "Bridging ancestral hand-spinning wisdom with modern extraction and precision weaving for global textile applications.",
  },
];

const CoreValues = () => {
  return (
    <section className="relative overflow-hidden bg-[#14261C] text-[#FBF9F5] py-20 md:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
        style={{ backgroundImage: "url('/assets/img/bg/corevalue.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#0D1912]/90 via-[#14261C]/80 to-[#0D1912]/95 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-4 space-y-4">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold">
              Guiding Ethos
            </p>
            <h2 className="font-serif-display text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.02]">
              Our Core <span className="font-normal text-[#B88A44]">Values</span>
            </h2>
            <p className="text-sm md:text-base text-[#FBF9F5]/75 leading-relaxed">
              Four enduring principles that govern every harvest, spindle, and
              handloom in our Himalayan workshops.
            </p>
          </Reveal>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-6">
            {coreValues.map((value, idx) => (
              <Reveal key={value.title} delay={idx * 90} className="h-full">
                <div className="h-full flex flex-col rounded-2xl bg-white/6 backdrop-blur-sm border border-white/12 p-7 hover:border-[#B88A44]/50 transition-colors">
                  <span className="font-mono text-xs text-[#B88A44]">
                    {value.num}
                  </span>
                  <h3 className="font-serif-display text-2xl md:text-3xl font-semibold text-[#FBF9F5] mt-2 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-[#FBF9F5]/75 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
