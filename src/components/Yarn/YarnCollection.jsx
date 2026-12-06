import React from "react";
import { yarnTypes } from "../data/yarnTypes";
import Reveal from "../common/Reveal";

const YarnCollection = () => {
  return (
    <section className="py-20 md:py-28 bg-[#FBF9F5] border-b border-[#E6DFD1]">
      <div className="editorial-container">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
              Eight Natural Yarns
            </p>
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold text-[#14261C] mb-3">
              Premium Yarn Collection
            </h2>
            <p className="text-base md:text-lg text-[#525E56]">
              Handcrafted, sustainable yarns sourced directly from the
              magnificent Himalayan region.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {yarnTypes.map((yarn, index) => (
            <Reveal key={yarn.id} delay={(index % 2) * 70}>
              <article className="group h-full bg-[#F3EFE6] border border-[#E6DFD1] rounded-2xl overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow">
                <div className="aspect-[16/10] overflow-hidden bg-[#E6DFD1] relative">
                  <img
                    src={yarn.image}
                    alt={yarn.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <h3 className="font-serif-display text-2xl md:text-3xl font-semibold text-[#14261C] mb-2">
                      {yarn.name}
                    </h3>
                    <p className="text-sm md:text-base text-[#525E56] leading-relaxed">
                      {yarn.description}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-[#E6DFD1]">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#B88A44] font-semibold">
                      Key Features
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {yarn.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-[#E8F2EC] text-[#14261C] border border-[#1B6B42]/20"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default YarnCollection;
