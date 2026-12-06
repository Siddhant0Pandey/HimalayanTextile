import React from "react";
import { ArrowRight } from "lucide-react";
import AnimatedMapPins from "../../storymap/AnimatedMapPins";
import Reveal from "../../common/Reveal";

const timelineData = [
  {
    year: "1995",
    title: "Humble Beginnings",
    description:
      "Nanda Dangi founded the company in Rukum, Nepal, starting with hand spinning nettle and hemp yarn using locally sourced natural fibers.",
    image: "/assets/img/1995.jpg",
  },
  {
    year: "2000",
    title: "Yarn Extraction Process Developed",
    description:
      "Improved traditional methods of fiber extraction and yarn making, laying the foundation for sustainable production.",
    image: "/assets/factory.png",
  },
  {
    year: "2007",
    title: "Handloom Weaving Introduced",
    description:
      "Started handwoven fabric production, employing and empowering over 50 local women in rural Nepal.",
    image: "/assets/img/handloom.jpg",
    corridor: {
      eyebrow: "Logistics Milestone",
      title: "Rolpa Hills to Kathmandu Valley",
      fromImg: "/assets/img/map-of-rolpa.png",
      fromLabel: "Rolpa & Rukum",
      toImg: "/assets/img/krm-map.png",
      toLabel: "Kathmandu Hub",
    },
  },
  {
    year: "2011",
    title: "Machine Production in Kathmandu",
    description:
      "Established machine spinning and weaving units in Kathmandu, combining traditional knowledge with modern technology.",
    image: "/assets/img/machinespun.jpg",
  },
  {
    year: "2017",
    title: "Export to India Begins",
    description:
      "Launched exports of yarn and handloom fabric to India, marking the first step into international trade.",
    corridor: {
      eyebrow: "Cross-Border Expansion",
      title: "Nepal to India Trade Corridor",
      fromImg: "/Maps/nep.png",
      fromLabel: "Nepal Production",
      toImg: "/Maps/ind.png",
      toLabel: "India Partners",
    },
  },
  {
    year: "2023",
    title: "Global Expansion",
    description:
      "Began exporting eco-friendly home textile products to global markets under a sustainable and ethical model.",
  },
];

const OurStoryTimeline = () => {
  return (
    <section className="py-20 md:py-28 bg-[#FBF9F5] border-b border-[#E6DFD1]">
      <div className="editorial-container space-y-20">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
              Three Decades of Craft
            </p>
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold text-[#14261C] leading-tight">
              Milestones Along the Himalayan Loom
            </h2>
          </div>
        </Reveal>

        <div className="space-y-16">
          {timelineData.map((item, idx) => (
            <div key={item.year} className="space-y-10">
              <Reveal delay={idx * 40}>
                <article className="rounded-3xl bg-[#F3EFE6] border border-[#E6DFD1] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className={item.image ? "lg:col-span-6 space-y-4" : "lg:col-span-12 space-y-4 max-w-3xl"}>
                    <span className="font-serif-display text-5xl md:text-6xl font-semibold text-[#1B6B42] block leading-none">
                      {item.year}
                    </span>
                    <h3 className="font-serif-display text-2xl md:text-3xl font-semibold text-[#14261C]">
                      {item.title}
                    </h3>
                    <p className="text-base text-[#525E56] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {item.image && (
                    <div className="lg:col-span-6">
                      <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#E6DFD1] bg-[#E6DFD1]">
                        <img
                          src={item.image}
                          alt={`${item.year} — ${item.title}`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>

              {item.corridor && (
                <Reveal>
                  <div className="rounded-2xl bg-[#14261C] text-[#FBF9F5] p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-4 space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#B88A44] font-semibold">
                        {item.corridor.eyebrow}
                      </p>
                      <h4 className="font-serif-display text-2xl font-semibold">
                        {item.corridor.title}
                      </h4>
                    </div>
                    <div className="md:col-span-8 flex flex-col sm:flex-row items-center justify-around gap-6">
                      <div className="flex flex-col items-center gap-2">
                        <img
                          src={item.corridor.fromImg}
                          alt={item.corridor.fromLabel}
                          loading="lazy"
                          className="h-24 w-auto object-contain"
                        />
                        <span className="text-xs text-[#FBF9F5]/80 font-medium">
                          {item.corridor.fromLabel}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[#B88A44]">
                        <span className="w-10 h-px bg-[#B88A44]/50 hidden sm:block" />
                        <ArrowRight className="w-5 h-5" aria-hidden="true" />
                        <span className="w-10 h-px bg-[#B88A44]/50 hidden sm:block" />
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <img
                          src={item.corridor.toImg}
                          alt={item.corridor.toLabel}
                          loading="lazy"
                          className="h-24 w-auto object-contain"
                        />
                        <span className="text-xs text-[#FBF9F5]/80 font-medium">
                          {item.corridor.toLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          ))}

          {/* Global Reach Interactive Pin Map */}
          <Reveal>
            <AnimatedMapPins />
          </Reveal>
        </div>

        {/* Closing Statement */}
        <Reveal>
          <div className="rounded-3xl bg-[#14261C] text-[#FBF9F5] p-10 md:p-16 text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold">
              Looking Forward
            </p>
            <h3 className="font-serif-display text-3xl md:text-5xl font-semibold">
              The Journey Continues
            </h3>
            <p className="text-base md:text-lg text-[#FBF9F5]/80 max-w-2xl mx-auto leading-relaxed">
              From rural Nepal to global markets, our commitment to sustainable
              and ethical textile production drives us forward into the future.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default OurStoryTimeline;
