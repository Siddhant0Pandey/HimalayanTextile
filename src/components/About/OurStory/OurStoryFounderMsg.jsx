import React from "react";
import Reveal from "../../common/Reveal";

function OurStoryFounderMsg() {
  return (
    <section className="py-20 md:py-28 bg-[#F3EFE6]">
      <div className="editorial-container">
        <div className="rounded-3xl bg-[#FBF9F5] border border-[#E6DFD1] p-8 sm:p-12 lg:p-16 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold">
                Leadership Letter
              </p>
              <h2 className="font-serif-display text-[clamp(2rem,4vw,3.25rem)] font-semibold text-[#14261C]">
                Chairman&apos;s Note
              </h2>

              <div className="space-y-4 text-[#525E56] text-base md:text-lg leading-relaxed">
                <p>
                  Himalayan Textile Industries was founded in 1995 by my mother,
                  Nanda Dangi, and my father, Kamal Dangi, with a vision to
                  create sustainable, natural fiber textiles while preserving
                  traditional artisan crafts.
                </p>
                <p>
                  Today, we are proud to be Nepal&apos;s No. 1 hand-spun yarn
                  manufacturer and exporter, offering a diverse range of
                  earth-friendly products including handloom fabrics, fashion
                  accessories, home textiles, and carpets.
                </p>
                <p>
                  Textile manufacturing is the second largest polluter after oil.
                  We are committed to replacing synthetic fibers with natural,
                  eco-friendly fibers.
                </p>
                <p>
                  At Himalayan Textile Industries, we believe in creating
                  products that protect our planet and empower our communities.
                </p>
              </div>

              <div className="pt-4 border-t border-[#E6DFD1] text-sm">
                <p className="text-[#525E56] italic mb-1">Warm regards,</p>
                <p className="font-serif-display text-2xl font-semibold text-[#14261C]">
                  Baburam Dangi
                </p>
                <p className="text-[#1B6B42] font-medium">
                  Chairman &amp; CEO · Himalayan Textile Industries
                </p>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#E6DFD1] shadow-lg bg-[#F3EFE6]">
                <img
                  src="/assets/img/Chairman's & Ceo.jpg"
                  alt="Baburam Dangi, Chairman & CEO of Himalayan Textile Industries"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurStoryFounderMsg;
