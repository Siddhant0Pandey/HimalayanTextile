import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function HeroTitle() {
  return (
    <section className="relative overflow-hidden bg-[#FBF9F5] border-b border-[#E6DFD1]">
      <div
        className="absolute inset-0 linen-grid-bg opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle Himalayan mountain silhouette horizon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 w-full h-28 md:h-44 text-[#F3EFE6] pointer-events-none"
      >
        <path
          fill="currentColor"
          d="M0,180 L140,125 L290,160 L460,82 L630,145 L820,60 L990,135 L1170,74 L1320,128 L1440,95 L1440,240 L0,240 Z"
        />
      </svg>

      <div className="relative z-10 editorial-container pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-7 space-y-6 animate-editorial-in">
            <div className="inline-flex items-center gap-2 max-w-full px-4 py-1.5 rounded-full bg-[#E8F2EC] border border-[#1B6B42]/20 text-[#14261C] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em]">
              <span>Welcome to the Himalayas</span>
            </div>

            <h1 className="font-serif-display text-[clamp(2.35rem,10vw,5.25rem)] lg:text-[clamp(3.5rem,6vw,5.25rem)] font-semibold leading-[1.02] text-[#14261C]">
              Himalayan Textile{" "}
              <span className="font-normal text-[#1B6B42]">
                Industries
              </span>
            </h1>

            <p className="text-base md:text-lg text-[#525E56] max-w-2xl leading-relaxed">
              Since 1995, we have transformed wild Himalayan nettle, organic hemp,
              flax, and natural botanicals into pure hand-spun yarns and artisan
              handloom fabrics — honoring Nepalese craft while replacing synthetic
              textiles with earth-born alternatives.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <Link
                to="/fiber"
                className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#14261C] text-[#FBF9F5] text-sm font-medium hover:bg-[#1B6B42] transition-colors shadow-sm min-h-12"
              >
                <span>Explore Natural Fibres</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/our-story"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-full border border-[#18201B]/20 bg-[#FBF9F5] text-[#18201B] text-sm font-medium hover:border-[#1B6B42] hover:text-[#1B6B42] transition-colors min-h-12"
              >
                <span>Discover Our Story</span>
              </Link>
            </div>

            {/* Heritage Strip */}
            <dl className="heritage-strip grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 mt-4 border-t border-[#E6DFD1] max-w-xl">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-[#525E56]">
                  Founded
                </dt>
                <dd className="font-serif-display text-2xl md:text-3xl font-semibold text-[#14261C] mt-1">
                  1995
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-[#525E56]">
                  Synthetics
                </dt>
                <dd className="font-serif-display text-2xl md:text-3xl font-semibold text-[#1B6B42] mt-1">
                  Zero %
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-[#525E56]">
                  Export Reach
                </dt>
                <dd className="font-serif-display text-2xl md:text-3xl font-semibold text-[#14261C] mt-1">
                  15+ Nations
                </dd>
              </div>
            </dl>
          </div>

          {/* Tactile Photography Collage */}
          <div className="lg:col-span-5 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7">
              <div className="aspect-[3/4] rounded-[2rem] overflow-hidden border border-[#E6DFD1] shadow-[0_24px_60px_rgba(20,38,28,0.12)] bg-[#F3EFE6]">
                <img
                  src="/assets/img/hero-section-1200.webp"
                  srcSet="/assets/img/hero-section-640.webp 640w, /assets/img/hero-section-1200.webp 1200w"
                  sizes="(min-width: 1024px) 560px, 105vw"
                  width={1200}
                  height={801}
                  alt="Natural Himalayan textile weaving craftsmanship"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="col-span-5 space-y-4">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#E6DFD1] shadow-lg bg-[#F3EFE6]">
                <img
                  src="/assets/img/yarn/yarns-800.webp"
                  srcSet="/assets/img/yarn/yarns-480.webp 480w, /assets/img/yarn/yarns-800.webp 800w"
                  sizes="(min-width: 1024px) 370px, 55vw"
                  width={800}
                  height={533}
                  alt="Hand-spun natural Himalayan yarns"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl bg-[#14261C] text-[#FBF9F5] p-4 shadow-md">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B88A44] font-semibold">
                  Rukum &amp; Kathmandu
                </p>
                <p className="text-xs text-[#FBF9F5]/85 mt-1 leading-relaxed">
                  Nepal&apos;s No. 1 hand-spun natural yarn manufacturer &amp;
                  exporter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
