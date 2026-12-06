import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import PageHero from "../common/PageHero";
import Reveal from "../common/Reveal";
import MinimalisticCTA from "../Yarn/MinimalisticCTA";
import { FIBER_LINKS } from "../data/fiberProcessData";

export default function FiberProcessLayout({ data }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (lightboxIndex === null && dialog.open) {
      dialog.close();
    }
  }, [lightboxIndex]);

  const activeStep =
    lightboxIndex !== null ? data.steps[lightboxIndex] : null;

  return (
    <div className="bg-[#FBF9F5] text-[#18201B]">
      <PageHero
        eyebrow="Natural Fibre Process"
        title={data.title}
        subtitle={data.subtitle}
        imageSrc={data.heroImage}
        imageAlt={data.name}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Fibres", to: "/fiber" },
          { label: data.name },
        ]}
      />

      {/* Quick Fibre Switcher */}
      <nav
        aria-label="Switch natural fibre"
        className="bg-[#F3EFE6] border-b border-[#E6DFD1] py-4"
      >
        <div className="editorial-container flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-xs uppercase tracking-[0.18em] text-[#525E56] font-semibold shrink-0 mr-2">
            All Fibres:
          </span>
          {FIBER_LINKS.map((item) => {
            const active = item.key === data.key;
            return (
              <Link
                key={item.key}
                to={item.path}
                aria-current={active ? "page" : undefined}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium shrink-0 transition-colors border ${
                  active
                    ? "bg-[#14261C] text-[#FBF9F5] border-[#14261C]"
                    : "bg-[#FBF9F5] text-[#18201B] border-[#E6DFD1] hover:border-[#1B6B42]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Step-by-Step Process Grid */}
      <section className="py-16 md:py-24">
        <div className="editorial-container">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-2">
                  {data.steps.length}-Stage Craft Lineage
                </p>
                <h2 className="font-serif-display text-3xl md:text-4xl font-semibold text-[#14261C]">
                  From Raw Harvest to Woven Textile
                </h2>
              </div>
              <p className="text-sm text-[#525E56]">
                Click any stage image to inspect closely.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.steps.map((step, index) => (
              <Reveal key={step.id} delay={(index % 3) * 60}>
                <article className="h-full bg-[#F3EFE6] border border-[#E6DFD1] rounded-2xl overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Inspect Step ${index + 1}: ${step.title}`}
                    className="group relative aspect-[4/3] overflow-hidden bg-[#E6DFD1] text-left cursor-pointer"
                  >
                    <img
                      src={step.bgImage}
                      alt={`${step.title} — ${data.name}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0D1912]/65 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#0D1912]/85 text-[#FBF9F5] font-mono text-xs">
                      Step {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FBF9F5]/90 text-[#14261C] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow-sm">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-serif-display text-2xl font-semibold text-[#14261C] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#525E56] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* About Fiber Essay */}
          <Reveal>
            <div className="mt-16 rounded-3xl bg-[#F3EFE6] border border-[#E6DFD1] p-8 md:p-12">
              <div
                className={
                  data.aboutImage
                    ? "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                    : "max-w-4xl"
                }
              >
                <div className={data.aboutImage ? "lg:col-span-7 space-y-4" : "space-y-4"}>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#B88A44] font-semibold">
                    Material Monograph
                  </p>
                  <h2 className="font-serif-display text-3xl md:text-4xl font-semibold text-[#14261C]">
                    {data.aboutHeading}
                  </h2>
                  <p className="text-base md:text-lg text-[#525E56] leading-relaxed">
                    {data.aboutText}
                  </p>
                </div>

                {data.aboutImage && (
                  <div className="lg:col-span-5">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E6DFD1] shadow-md">
                      <img
                        src={data.aboutImage}
                        alt={data.aboutHeading}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <MinimalisticCTA product_name={data.ctaName} />

      {/* Accessible Native Dialog Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setLightboxIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightboxIndex(null);
        }}
        className="m-auto rounded-3xl bg-[#14261C] text-[#FBF9F5] border border-white/15 p-0 max-w-3xl w-[calc(100%-2rem)] shadow-2xl backdrop:bg-[#0D1912]/80 backdrop:backdrop-blur-xs"
      >
        {activeStep && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close stage viewer"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#0D1912]/80 text-[#FBF9F5] hover:bg-[#1B6B42] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="aspect-[16/10] bg-black overflow-hidden rounded-t-3xl">
              <img
                src={activeStep.bgImage}
                alt={activeStep.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-6 md:p-8 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#B88A44] uppercase tracking-widest">
                  Step {String(lightboxIndex + 1).padStart(2, "0")} of{" "}
                  {String(data.steps.length).padStart(2, "0")}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + data.steps.length) %
                          data.steps.length
                      )
                    }
                    aria-label="Previous step"
                    className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % data.steps.length)
                    }
                    aria-label="Next step"
                    className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <h3 className="font-serif-display text-2xl md:text-3xl font-semibold">
                {activeStep.title}
              </h3>
              <p className="text-sm md:text-base text-[#FBF9F5]/80 leading-relaxed">
                {activeStep.description}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
