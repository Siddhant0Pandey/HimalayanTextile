import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Recycle, ShieldCheck } from "lucide-react";
import Reveal from "../common/Reveal";

const missionPoints = [
  "At the heart of our textile innovations lies a deep commitment to sustainability. We focus on ethical sourcing and eco-friendly manufacturing.",
  "Every fabric we produce tells a story of responsibility—from using organic materials to reducing water usage across production.",
  "Our mission is to weave a better future—combining quality, innovation, and care for the planet in every thread.",
];

const visionItems = [
  {
    icon: Leaf,
    title: "Eco-Friendly Materials",
    description: "We source textiles that are biodegradable and recyclable.",
  },
  {
    icon: Recycle,
    title: "Sustainable Production",
    description: "Our production process reduces water and energy waste.",
  },
  {
    icon: ShieldCheck,
    title: "Ethical Practices",
    description: "We ensure fair labor practices in all manufacturing units.",
  },
];

export default function HorizontalSnapPanels() {
  return (
    <>
      {/* Heritage Introduction */}
      <section className="py-20 md:py-28 bg-[#FBF9F5] border-b border-[#E6DFD1]">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.06] text-[#14261C]">
              Himalayan Textile
            </h2>
            <p className="text-base md:text-lg text-[#525E56] leading-relaxed">
              <strong className="text-[#14261C] font-semibold">
                Himalayan Textile
              </strong>{" "}
              is a heritage-inspired brand dedicated to preserving the timeless
              art of handwoven textiles from the Himalayas. Blending tradition
              with sustainability, we empower local artisans—especially women—to
              craft each piece with care, using natural fibers and eco-friendly
              processes.
            </p>
            <div className="pt-2">
              <Link
                to="/our-story"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#14261C] text-[#FBF9F5] text-sm font-medium hover:bg-[#1B6B42] transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[4/5] rounded-md overflow-hidden border border-[#E6DFD1] shadow-md bg-[#F3EFE6]">
              <img
                src="/assets/img/yarn/yarns.jpg"
                alt="Natural Himalayan spun yarns"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] rounded-md overflow-hidden border border-[#E6DFD1] shadow-md bg-[#F3EFE6] mt-8">
              <img
                src="/assets/img/fabric/main.jpg"
                alt="Handloom artisans crafting sustainable textiles"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 md:py-24 bg-[#F3EFE6] border-b border-[#E6DFD1]">
        <div className="editorial-container">
          <Reveal>
            <h2 className="font-serif-display text-[clamp(2rem,4vw,3.25rem)] font-semibold text-[#14261C] mb-12">
              Our Mission
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {missionPoints.map((text, idx) => (
              <Reveal key={idx} delay={idx * 90}>
                <div className="h-full bg-[#FBF9F5] border border-[#E6DFD1] rounded-md p-7 flex flex-col justify-between shadow-xs">
                  <p className="text-[#18201B] text-base leading-relaxed">
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="py-20 md:py-24 bg-[#FBF9F5] border-b border-[#E6DFD1]">
        <div className="editorial-container">
          <Reveal>
            <h2 className="font-serif-display text-[clamp(2rem,4vw,3.25rem)] font-semibold text-[#14261C] mb-12">
              Our Vision
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visionItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 90}>
                  <div className="h-full bg-[#14261C] text-[#FBF9F5] rounded-md p-7 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif-display text-2xl font-semibold mb-2 flex items-center gap-2.5">
                        <Icon className="w-5 h-5 shrink-0 text-[#B88A44]" aria-hidden="true" />
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#FBF9F5]/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
