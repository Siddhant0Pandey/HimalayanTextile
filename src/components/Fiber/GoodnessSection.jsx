import React from "react";
import { FaLeaf, FaRecycle, FaBolt, FaHeart } from "react-icons/fa";
import GoodnessCard from "./GoodnessCard";
import Reveal from "../common/Reveal";

const goodnessItems = [
  {
    icon: FaLeaf,
    title: "Eco-Friendly",
    description:
      "Made with sustainable materials and processes that care for the Earth.",
  },
  {
    icon: FaRecycle,
    title: "Recyclable",
    description:
      "All parts are fully recyclable, supporting a circular economy.",
  },
  {
    icon: FaBolt,
    title: "Energy Efficient",
    description:
      "Designed to consume less power during manufacturing and use.",
  },
  {
    icon: FaHeart,
    title: "Ethical Sourcing",
    description:
      "All materials are ethically sourced, promoting fair labor and trade.",
  },
];

const GoodnessSection = () => {
  return (
    <section className="py-20 md:py-24 bg-[#FBF9F5] border-b border-[#E6DFD1]">
      <div className="editorial-container">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
              Fibre Standards
            </p>
            <h2 className="font-serif-display text-[clamp(2rem,4vw,3.25rem)] font-semibold text-[#14261C] mb-3">
              Our Commitment to Goodness
            </h2>
            <p className="text-base text-[#525E56]">
              We&apos;re proud to follow sustainable and ethical practices at
              every step.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {goodnessItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <GoodnessCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GoodnessSection;
