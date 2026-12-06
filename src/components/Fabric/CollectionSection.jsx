import React from "react";
import Reveal from "../common/Reveal";

export default function CollectionsSection({ collections }) {
  return (
    <section className="py-20 md:py-28 bg-[#FBF9F5]">
      <div className="editorial-container">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
              Nine Woven &amp; Natural Textiles
            </p>
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold text-[#14261C]">
              Our Collections
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {collections.map((collection, index) => (
            <Reveal key={collection.title} delay={(index % 3) * 60}>
              <article className="group h-full bg-[#F3EFE6] border border-[#E6DFD1] rounded-2xl overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow">
                <div className="aspect-[4/3] overflow-hidden bg-[#E6DFD1] relative">
                  <img
                    src={collection.image}
                    alt={`${collection.title}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#14261C]/90 text-[#FBF9F5] font-mono text-xs">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-serif-display text-2xl font-semibold text-[#14261C] mb-2">
                    {collection.title}
                  </h3>
                  <p className="text-sm text-[#525E56] leading-relaxed">
                    {collection.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
