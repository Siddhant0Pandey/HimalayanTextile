import React from "react";
import {
  FaSeedling,
  FaIndustry,
  FaPalette,
  FaShieldAlt,
  FaBolt,
} from "react-icons/fa";
import Reveal from "../common/Reveal";

const timelineData = [
  {
    id: 1,
    title: "Fiber Sourcing",
    description:
      "Carefully selected natural fibers and blends from trusted local growers and suppliers.",
    bgImage: "/assets/img/fiberSourcing.jpg",
    icon: FaSeedling,
  },
  {
    id: 2,
    title: "Yarn Spinning",
    description:
      "Precision spinning ensures strength, softness, and consistency.",
    bgImage: "/assets/img/yarnSpinning.jpg",
    icon: FaIndustry,
  },
  {
    id: 3,
    title: "Dyeing & Finishing",
    description: "Eco-conscious dyeing with vibrant, long-lasting colors.",
    bgImage: "/assets/img/dyeing&Finishing.jpg",
    icon: FaPalette,
  },
  {
    id: 4,
    title: "Weaving & Knitting",
    description:
      "Traditional craftsmanship meets modern machinery for perfect fabric.",
    bgImage: "/assets/img/weaving&knitting.jpg",
    icon: FaBolt,
  },
  {
    id: 5,
    title: "Quality Control",
    description:
      "Every batch undergoes strict inspection to meet international standards.",
    bgImage: "/assets/img/qualityControl.jpg",
    icon: FaShieldAlt,
  },
];

export default function VerticalTimeline() {
  return (
    <section className="py-20 md:py-28 bg-[#F3EFE6] border-b border-[#E6DFD1]">
      <div className="editorial-container">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
              Production Discipline
            </p>
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold text-[#14261C]">
              Our Process
            </h2>
          </div>
        </Reveal>

        <div className="relative max-w-5xl mx-auto">
          <div
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-[#1B6B42]/25"
            aria-hidden="true"
          />

          <div className="space-y-10 md:space-y-14">
            {timelineData.map((item, index) => {
              const isLeft = index % 2 === 0;
              const Icon = item.icon;
              return (
                <Reveal key={item.id} delay={index * 60}>
                  <div
                    className={`relative flex flex-col md:flex-row items-center gap-6 ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className="w-full md:w-[calc(50%-2rem)]">
                      <article className="bg-[#FBF9F5] border border-[#E6DFD1] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow">
                        <div className="aspect-[16/9] overflow-hidden bg-[#E6DFD1] relative">
                          <img
                            src={item.bgImage}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#14261C]/90 text-[#FBF9F5] font-mono text-xs">
                            Stage 0{item.id}
                          </span>
                        </div>
                        <div className="p-6">
                          <h3 className="font-serif-display text-2xl font-semibold text-[#14261C] mb-2">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#525E56] leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    </div>

                    <div className="hidden md:flex w-16 justify-center z-10">
                      <div className="w-11 h-11 rounded-full bg-[#1B6B42] text-[#FBF9F5] border-4 border-[#F3EFE6] shadow-md flex items-center justify-center">
                        <Icon size={16} aria-hidden="true" />
                      </div>
                    </div>

                    <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
