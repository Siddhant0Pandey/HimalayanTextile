import React from "react";
import { MountainSnow, Wind, Leaf } from "lucide-react";
import Reveal from "../common/Reveal";

const values = [
  {
    icon: MountainSnow,
    title: "Heritage",
    description: "Rooted in Himalayan tradition",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Eco-friendly practices",
  },
  {
    icon: Wind,
    title: "Craftsmanship",
    description: "Artisan-made excellence",
  },
];

export default function PhilosophySection() {
  return (
    <section className="py-20 md:py-24 bg-[#F3EFE6] border-b border-[#E6DFD1]">
      <div className="editorial-container">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
              Guiding Principles
            </p>
            <h2 className="font-serif-display text-[clamp(2rem,4vw,3.25rem)] font-semibold text-[#14261C]">
              Our Philosophy
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Reveal key={value.title} delay={index * 80}>
                <div className="h-full bg-[#FBF9F5] border border-[#E6DFD1] rounded-2xl p-8 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl bg-[#E8F2EC] text-[#1B6B42] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif-display text-2xl font-semibold text-[#14261C] mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-[#525E56]">{value.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={160}>
          <p className="mt-14 text-center text-base md:text-lg text-[#525E56] max-w-3xl mx-auto leading-relaxed">
            From the pristine valleys of the Himalayas, we source natural fibers
            and transform them using time-honored techniques. Each textile tells
            a story of sustainable innovation and cultural preservation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
