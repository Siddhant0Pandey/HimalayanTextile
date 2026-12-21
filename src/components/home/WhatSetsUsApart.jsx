import React from "react";
import Reveal from "../common/Reveal";

const pillars = [
  {
    image: "/assets/img/Fiber/raw01.png",
    title: "100% Himalayan Nettle Fiber",
    reason:
      "Harvested from wild Himalayan nettle, our fiber is organic, traceable, and supports local communities.",
  },
  {
    image: "/assets/img/hempp.svg",
    isIcon: true,
    title: "Zero Polyester, Pure Natural",
    reason:
      "Unlike conventional textiles, we never blend in polyester. Every product is fully biodegradable and eco-friendly.",
  },
  {
    image: "/assets/img/extra/skillartisan.jpg",
    title: "Handcrafted by Skilled Artisans",
    reason:
      "Our Nepalese artisans use traditional techniques to transform nettle fiber into durable, breathable textiles with unique character.",
  },
  {
    isQuote: true,
    title: "Woven from Nature, Crafted for Life.",
    reason:
      "A reflection of our ethos: pure nettle fiber, sustainable outside and in, telling a story of heritage and environmental stewardship.",
  },
];

export default function WhatSetsUsApartHorizontal() {
  return (
    <section className="py-20 md:py-28 bg-[#F3EFE6] border-b border-[#E6DFD1]">
      <div className="editorial-container">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold text-[#14261C] leading-tight">
              What Sets Us Apart
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => (
            <Reveal key={pillar.title} delay={idx * 80}>
              <article
                className={`h-full rounded-md p-6 flex flex-col justify-between border ${
                  pillar.isQuote
                    ? "bg-[#14261C] text-[#FBF9F5] border-[#14261C]"
                    : "bg-[#FBF9F5] text-[#18201B] border-[#E6DFD1]"
                }`}
              >
                <div>

                  {!pillar.isQuote && (
                    <div
                      className={`mb-5 rounded-md overflow-hidden ${
                        pillar.isIcon
                          ? "h-40 bg-[#E8F2EC] flex items-center justify-center p-6"
                          : "aspect-[4/3] bg-[#E6DFD1]"
                      }`}
                    >
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        loading="lazy"
                        className={
                          pillar.isIcon
                            ? "w-20 h-20 object-contain"
                            : "w-full h-full object-cover"
                        }
                      />
                    </div>
                  )}

                  <h3
                    className={`font-serif-display text-2xl font-semibold leading-snug mb-3 ${
                      pillar.isQuote ? "text-[#B88A44] text-3xl mt-4" : "text-[#14261C]"
                    }`}
                  >
                    {pillar.isQuote ? `"${pillar.title}"` : pillar.title}
                  </h3>
                </div>

                <p
                  className={`text-sm leading-relaxed ${
                    pillar.isQuote ? "text-[#FBF9F5]/80" : "text-[#525E56]"
                  }`}
                >
                  {pillar.reason}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
