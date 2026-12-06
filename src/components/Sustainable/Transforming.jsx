import React from "react";
import Reveal from "../common/Reveal";

const initiatives = [
  {
    title: "Forests and Grasslands Restoration",
    description:
      "By planting trees and afforesting degraded lands near operational sites, we support biodiversity and create carbon sinks.",
  },
  {
    title: "Water Conservation",
    description:
      "Water is a critical resource for textile production. Through monitoring, treatment, and efficient reuse, we aim to achieve water positivity by 2030.",
  },
  {
    title: "Net-Zero Carbon Goals",
    description:
      "Our eco-friendly product lines, combined with renewable energy adoption and conservation practices, underscore our commitment to reducing our carbon footprint.",
  },
];

export default function Transforming() {
  return (
    <section className="py-20 md:py-28 bg-[#FBF9F5]">
      <div className="editorial-container">
        <Reveal>
          <div className="rounded-3xl bg-[#14261C] text-[#FBF9F5] p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-xl">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold">
                Environmental Vision
              </p>
              <h2 className="font-serif-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight">
                Transforming the Planet: A Vision for the Future
              </h2>
              <p className="text-base text-[#FBF9F5]/80 leading-relaxed">
                As a business operating in Nepal, a developing economy with
                ambitious Net Zero goals, we bear the responsibility of leading
                by example. Our environmental initiatives include:
              </p>

              <ul className="space-y-4">
                {initiatives.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-2xl bg-white/6 border border-white/10 p-5"
                  >
                    <h3 className="font-serif-display text-xl font-semibold text-[#B88A44] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#FBF9F5]/80 leading-relaxed">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-[#0D1912]">
                <img
                  src="/assets/img/transform.jpg"
                  alt="Forest restoration and sustainable textile future"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
