import React from "react";
import { FaStar } from "react-icons/fa";
import { IoIosColorPalette } from "react-icons/io";
import { FaEarthAmericas, FaRecycle } from "react-icons/fa6";
import { GrDeliver } from "react-icons/gr";
import Reveal from "../common/Reveal";

const cardData = [
  {
    title: "Quality Fabrics",
    description: "Top-grade textiles with durability and comfort.",
    icon: FaStar,
  },
  {
    title: "Innovative Designs",
    description: "Trendy and modern patterns tailored to client needs.",
    icon: IoIosColorPalette,
  },
  {
    title: "Global Reach",
    description: "Supplying clients across continents with ease.",
    icon: FaEarthAmericas,
  },
  {
    title: "Sustainable Production",
    description: "Eco-conscious processes and ethical sourcing.",
    icon: FaRecycle,
  },
  {
    title: "Reliable Delivery",
    description: "On-time delivery and professional handling.",
    icon: GrDeliver,
  },
];

const AboutKeyStrength = () => {
  return (
    <section className="py-20 md:py-28 bg-[#FBF9F5] border-b border-[#E6DFD1]">
      <div className="editorial-container">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold text-[#14261C]">
              Our Key Strengths
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {cardData.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={index * 70}>
                <div className="h-full bg-[#F3EFE6] border border-[#E6DFD1] rounded-md p-6 flex flex-col justify-between hover:border-[#1B6B42]/40 transition-colors">
                  <div>
                    <h3 className="font-serif-display text-2xl font-semibold text-[#14261C] mb-2 flex items-center gap-2.5">
                      <Icon className="w-5 h-5 shrink-0 text-[#1B6B42]" aria-hidden="true" />
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#525E56] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutKeyStrength;
