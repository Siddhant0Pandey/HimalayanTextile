import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../common/Reveal";

export default function AnimatedHeadhero() {
  return (
    <section className="py-20 md:py-28 bg-[#FBF9F5] border-b border-[#E6DFD1]">
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <Reveal className="lg:col-span-6 space-y-6">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold">
            Craft &amp; Origin
          </p>
          <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.06] text-[#14261C]">
            Why <span className="italic text-[#1B6B42]">Our Yarn?</span>
          </h2>
          <p className="text-base md:text-lg text-[#525E56] leading-relaxed">
            <strong className="text-[#1B6B42] font-semibold">
              Why Our Yarn
            </strong>{" "}
            stands apart lies in its origin and purpose. Each skein is made from
            carefully selected natural fibers, hand-spun by skilled artisans
            using traditional{" "}
            <strong className="text-[#14261C] font-semibold">
              Himalayan techniques
            </strong>
            . Our yarn is not only soft and durable, but it also carries the
            essence of sustainable craftsmanship—ethically sourced,
            environmentally conscious, and deeply rooted in cultural heritage.
            It&apos;s more than just a material; it&apos;s a meaningful thread
            connecting people, planet, and tradition.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 bg-[#14261C] text-[#FBF9F5] text-sm font-medium px-7 py-3.5 rounded-full hover:bg-[#1B6B42] transition-colors shadow-sm"
            >
              <span>Inquire About Yarn</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#E6DFD1] shadow-md bg-[#F3EFE6]">
            <img
              src="/assets/img/yarn/yarns.jpg"
              alt="Traditional Himalayan yarn skeins"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1912]/80 to-transparent p-4">
              <p className="text-[#FBF9F5] text-sm font-medium">
                Traditional Yarns
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#E6DFD1] shadow-md bg-[#F3EFE6] mt-8">
            <img
              src="/assets/img/yarn/master.jpg"
              alt="Master artisan spinning yarn in Nepal"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1912]/80 to-transparent p-4">
              <p className="text-[#FBF9F5] text-sm font-medium">
                Master Artisans
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
