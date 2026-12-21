import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function MinimalisticCTA({ product_name = "Textiles" }) {
  return (
    <section className="bg-[#14261C] text-[#FBF9F5] py-20 md:py-24 border-t border-white/10">
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <h2 className="lg:col-span-6 font-serif-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-tight text-[#FBF9F5]">
          Sourcing {product_name.toLowerCase()}?
        </h2>

        <div className="lg:col-span-6 space-y-8">
          <p className="text-base md:text-lg text-[#FBF9F5]/80 max-w-xl leading-relaxed">
            Tell us what you need, from sample swatches to wholesale orders and
            custom partnerships.
          </p>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#1B6B42] hover:bg-[#238251] text-[#FBF9F5] text-sm md:text-base font-medium transition-colors duration-200"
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
