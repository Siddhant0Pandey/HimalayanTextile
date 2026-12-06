import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function MinimalisticCTA({ product_name = "Textiles" }) {
  return (
    <section className="bg-[#14261C] text-[#FBF9F5] py-20 md:py-24 border-t border-white/10">
      <div className="editorial-container">
        <div className="rounded-3xl bg-[#0D1912] border border-[#B88A44]/25 px-8 py-14 md:px-16 md:py-20 text-center max-w-5xl mx-auto shadow-2xl">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-4">
            Bespoke Sourcing &amp; Export
          </p>

          <h2 className="font-serif-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-tight text-[#FBF9F5] mb-5">
            Ready to Experience{" "}
            <span className="italic text-[#B88A44]">Himalayan Quality?</span>
          </h2>

          <p className="text-base md:text-lg text-[#FBF9F5]/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            We invite you to explore our collection of premium {product_name} and
            discover the perfect material for your next creative project.
          </p>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#1B6B42] hover:bg-[#238251] text-[#FBF9F5] text-sm md:text-base font-medium transition-all duration-200 shadow-lg"
          >
            <span>Request Samples &amp; Inquiry</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
