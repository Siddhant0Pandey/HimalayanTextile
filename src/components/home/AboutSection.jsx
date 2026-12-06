import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Droplet, Globe, Leaf, Recycle } from "lucide-react";
import Reveal from "../common/Reveal";

const sustainabilityStats = [
  {
    icon: Leaf,
    value: "100%",
    label: "Organic Materials",
    detail: "Botanical & renewable Himalayan fibers",
  },
  {
    icon: Droplet,
    value: "85%",
    label: "Water Saved",
    detail: "Low-impact, rainwater-fed cultivation",
  },
  {
    icon: Recycle,
    value: "90%",
    label: "Waste Recycled",
    detail: "Circular processing with zero synthetic runoff",
  },
  {
    icon: Globe,
    value: "15+",
    label: "Global Markets",
    detail: "Trusted export partner across continents",
  },
];

const AboutSection = () => {
  return (
    <section className="py-20 md:py-28 bg-[#FBF9F5] border-b border-[#E6DFD1]">
      <div className="editorial-container space-y-16">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold">
                About Himalayan Textile Industries
              </p>
              <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.06] text-[#14261C]">
                Weaving Tomorrow&apos;s{" "}
                <span className="italic font-normal text-[#1B6B42]">
                  Sustainability
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-[#525E56] text-base leading-relaxed">
                Since 1995,{" "}
                <strong className="font-semibold text-[#14261C]">
                  Himalayan Textile Industries
                </strong>{" "}
                has been a leader in Nepal&apos;s textile industry, specializing in
                manufacturing natural fibers, yarns, fabrics, and eco-friendly
                fashion products. By combining traditional handmade craftsmanship
                with modern technology, we create{" "}
                <strong className="font-semibold text-[#1B6B42]">
                  sustainable products
                </strong>{" "}
                that preserve artisan heritage while protecting our planet.
              </p>
              <Link
                to="/our-story"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1B6B42] hover:text-[#14261C] transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Measurable Impact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sustainabilityStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} delay={idx * 80}>
                <div className="h-full rounded-2xl bg-[#F3EFE6] border border-[#E6DFD1] p-7 flex flex-col justify-between hover:border-[#1B6B42]/40 transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-[#14261C] text-[#FBF9F5] flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-serif-display text-4xl md:text-5xl font-semibold text-[#14261C]">
                      {stat.value}
                    </div>
                    <h3 className="font-sans text-base font-semibold text-[#18201B] mt-2">
                      {stat.label}
                    </h3>
                    <p className="text-sm text-[#525E56] mt-1">{stat.detail}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
