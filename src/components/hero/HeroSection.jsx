import React, { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { Pause, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { sectionsData } from "../data/sectionsData";
import Reveal from "../common/Reveal";

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [shouldLoad, setShouldLoad] = useState(false);
  const videoRef = useRef(null);
  // Videos are 2–47 MB each: fetch only once the section is near, and pause it off-screen.
  const { ref: sectionRef, inView } = useInView({ rootMargin: "300px 0px" });

  const activeItem = sectionsData[activeIndex];

  useEffect(() => {
    if (inView) setShouldLoad(true);
    const video = videoRef.current;
    if (!video) return;
    if (inView && isPlaying) video.play().catch(() => {});
    else video.pause();
  }, [inView, isPlaying, activeIndex, shouldLoad]);

  const handleSelect = (idx) => {
    setActiveIndex(idx);
    setIsPlaying(true);
  };

  const togglePlayback = () => setIsPlaying((playing) => !playing);

  const handlePrev = () => {
    handleSelect((activeIndex - 1 + sectionsData.length) % sectionsData.length);
  };

  const handleNext = () => {
    handleSelect((activeIndex + 1) % sectionsData.length);
  };

  return (
    <section ref={sectionRef} className="bg-[#14261C] text-[#FBF9F5] py-20 md:py-28">
      <div className="editorial-container">
        <Reveal>
          <div className="max-w-3xl mb-12 md:mb-16">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
              Why It Matters
            </p>
            <h2 className="font-serif-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.08]">
              There are challenges in the textile industry.{" "}
              <span className="font-normal text-[#B88A44]">
                Himalayan Textile is here with the answer.
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Chapter List */}
          <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label="Textile industry challenges and solutions">
            {sectionsData.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const isProblem = item.type === "problem";
              const challengeNumber = isProblem
                ? String(
                    sectionsData
                      .slice(0, idx + 1)
                      .filter((section) => section.type === "problem").length
                  ).padStart(2, "0")
                : null;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left px-5 py-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? "bg-[#FBF9F5] text-[#14261C] border-[#FBF9F5] shadow-lg"
                      : "bg-white/5 text-[#FBF9F5]/80 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {challengeNumber && (
                      <span
                        className={`font-mono text-xs shrink-0 ${
                          isSelected ? "text-[#1B6B42]" : "text-[#B88A44]"
                        }`}
                      >
                        {challengeNumber}
                      </span>
                    )}
                    <span className="font-serif-display text-xl font-semibold truncate">
                      {item.title}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 text-[10px] uppercase tracking-[0.18em] font-semibold px-2.5 py-1 rounded-full border ${
                      isProblem
                        ? isSelected
                          ? "bg-[#fef3f2] text-[#b42318] border-[#fecdca]"
                          : "bg-red-500/15 text-red-200 border-red-400/30"
                        : isSelected
                        ? "bg-[#E8F2EC] text-[#1B6B42] border-[#1B6B42]/25"
                        : "bg-emerald-500/15 text-emerald-200 border-emerald-400/30"
                    }`}
                  >
                    {isProblem ? "Challenge" : "Solution"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Story Film Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden bg-[#0D1912] border border-white/10 shadow-2xl">
              <div className="relative aspect-video bg-black">
                <video
                  ref={videoRef}
                  key={activeItem.videoSrc}
                  src={shouldLoad ? activeItem.videoSrc : undefined}
                  preload={shouldLoad ? "auto" : "none"}
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0D1912] via-transparent to-black/25 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Video Controls */}
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlayback}
                    aria-label={isPlaying ? "Pause background video" : "Play background video"}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0D1912]/80 backdrop-blur-sm text-[#FBF9F5] border border-white/20 text-xs font-medium hover:bg-[#1B6B42] transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span
                    className={`text-xs uppercase tracking-[0.2em] font-semibold px-3 py-1 rounded-full border ${
                      activeItem.type === "problem"
                        ? "bg-red-500/15 text-red-200 border-red-400/30"
                        : "bg-emerald-500/15 text-emerald-200 border-emerald-400/30"
                    }`}
                  >
                    {activeItem.type === "problem"
                      ? "Industry Challenge"
                      : "Himalayan Textile Solution"}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous chapter"
                      className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next chapter"
                      className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <h3 className="font-serif-display text-2xl md:text-3xl font-semibold text-[#FBF9F5]">
                  {activeItem.title}
                </h3>

                <p className="text-[#FBF9F5]/80 text-sm md:text-base leading-relaxed">
                  {activeItem.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
