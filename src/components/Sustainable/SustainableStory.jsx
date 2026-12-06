import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "../common/Reveal";

const chapters = [
  {
    eyebrow: "01 · Perspective",
    title: "Hey, Our Environment Matters.",
    body: "Everything we build, use, and throw away leaves a mark. But what if we could leave a better one?",
  },
  {
    eyebrow: "02 · The Crisis",
    title: "There’s a Problem.",
    body: "The materials we rely on every day are hurting the planet — draining resources, polluting ecosystems, and harming communities.",
  },
  {
    eyebrow: "03 · Action",
    title: "We Took Responsibility.",
    body: "At HTI, we didn’t wait for someone else to change things. We reimagined how materials should be made.",
  },
  {
    eyebrow: "04 · Blueprint",
    title: "Inspired by Nature.",
    body: "Nature’s way is circular, efficient, and balanced. That’s our blueprint for creating smarter, greener materials.",
  },
  {
    eyebrow: "05 · Stewardship",
    title: "Every Step Matters.",
    body: "From sourcing raw inputs to water and energy use to the product’s end-of-life — we consider everything.",
  },
  {
    eyebrow: "06 · Craft",
    title: "Holistic Innovation.",
    body: "We design with intention, pioneer greener practices, and constantly rethink our methods — not for perfection, but for progress.",
  },
  {
    eyebrow: "07 · Impact",
    title: "Better for People. Better for the Planet.",
    body: "Our materials don’t just feel good — they do good. For humans. For nature. For generations.",
  },
  {
    eyebrow: "08 · Commitment",
    title: "This Is Just the Beginning.",
    body: "Sustainability isn’t a checkbox — it’s a journey. And we’re in it for the long haul.",
  },
  {
    eyebrow: "09 · Horizon",
    title: "Way Better Materials, for a Way Better World.",
    body: "Join us as we build a future that’s not just innovative — but truly sustainable.",
  },
];

export default function SustainabilityStory() {
  const [active, setActive] = useState(0);
  const current = chapters[active];

  return (
    <section className="relative overflow-hidden bg-[#14261C] text-[#FBF9F5] py-20 md:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 pointer-events-none"
        style={{ backgroundImage: "url('/assets/img/denseforest.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0D1912]/85 via-[#14261C]/75 to-[#0D1912]/90 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 editorial-container space-y-12">
        <Reveal>
          <div className="rounded-3xl bg-[#0D1912]/80 backdrop-blur-md border border-white/15 p-8 md:p-14 max-w-4xl mx-auto text-center space-y-6 shadow-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#B88A44]">
              {current.eyebrow}
            </p>
            <h2 className="font-serif-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-tight text-[#FBF9F5]">
              {current.title}
            </h2>
            <p className="text-base md:text-xl text-[#FBF9F5]/85 leading-relaxed max-w-2xl mx-auto">
              {current.body}
            </p>

            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                type="button"
                onClick={() =>
                  setActive((active - 1 + chapters.length) % chapters.length)
                }
                aria-label="Previous sustainability chapter"
                className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="font-mono text-xs text-[#FBF9F5]/70 px-3">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(chapters.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setActive((active + 1) % chapters.length)}
                aria-label="Next sustainability chapter"
                className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Chapter Index Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {chapters.map((chapter, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={chapter.eyebrow}
                type="button"
                onClick={() => setActive(idx)}
                className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#FBF9F5] text-[#14261C] border-[#FBF9F5]"
                    : "bg-white/6 text-[#FBF9F5]/85 border-white/10 hover:bg-white/12"
                }`}
              >
                <span
                  className={`font-mono text-[11px] block mb-1 ${
                    isSelected ? "text-[#1B6B42]" : "text-[#B88A44]"
                  }`}
                >
                  {chapter.eyebrow}
                </span>
                <p className="font-serif-display text-xl font-semibold">
                  {chapter.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
