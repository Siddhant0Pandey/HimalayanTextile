import React from "react";
import Reveal from "../common/Reveal";

export default function HeroSection() {
  return (
    <section className="py-20 md:py-24 bg-[#FBF9F5] border-b border-[#E6DFD1]">
      <div className="editorial-container text-center max-w-3xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
            Where Tradition Meets Innovation
          </p>
          <h2 className="font-serif-display text-[clamp(2.25rem,5vw,4rem)] font-semibold text-[#14261C] leading-[1.06] mb-5">
            Himalayan Textiles
          </h2>
          <div className="w-16 h-px bg-[#B88A44] mx-auto mb-6" />
          <p className="text-base md:text-lg text-[#525E56] leading-relaxed">
            Centuries of craftsmanship woven into sustainable, beautiful textiles
            from the heart of the Himalayas.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
