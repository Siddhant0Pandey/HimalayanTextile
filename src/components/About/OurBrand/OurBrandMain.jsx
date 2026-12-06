import React from "react";
import { ArrowUpRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import Reveal from "../../common/Reveal";

const OurBrandMain = () => {
  return (
    <section className="py-20 md:py-28 bg-[#FBF9F5]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Brand Feature Image */}
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl overflow-hidden border border-[#E6DFD1] shadow-lg bg-[#F3EFE6]">
              <img
                src="/assets/img/Dangi.png"
                alt="Dangiz by Himalayan Textile Industries"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="flex items-center justify-between px-2">
              <span className="text-xs uppercase tracking-[0.2em] text-[#525E56] font-semibold">
                Follow Dangiz
              </span>
              <div className="flex items-center gap-3">
                {[
                  { icon: <FaFacebookF className="w-4 h-4" aria-hidden="true" />, label: "Facebook" },
                  { icon: <FaInstagram className="w-4 h-4" aria-hidden="true" />, label: "Instagram" },
                  { icon: <FaLinkedinIn className="w-4 h-4" aria-hidden="true" />, label: "LinkedIn" },
                  { icon: <FaXTwitter className="w-4 h-4" aria-hidden="true" />, label: "X" },
                ].map(({ icon, label }) => (
                  <a
                    key={label}
                    href="https://dangiz.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Dangiz on ${label}`}
                    className="w-10 h-10 rounded-full bg-[#F3EFE6] border border-[#E6DFD1] text-[#14261C] hover:bg-[#1B6B42] hover:text-[#FBF9F5] hover:border-[#1B6B42] flex items-center justify-center transition-colors"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Editorial Story & Product Grid */}
          <Reveal delay={100} className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold">
              Consumer Lifestyle Line
            </p>
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold text-[#14261C] leading-none">
              Dangiz
            </h2>
            <p className="text-base md:text-lg text-[#525E56] leading-relaxed">
              Dangiz is a sustainable lifestyle brand by Himalayan Textile
              Industries, a sister concern of the Dangi Group. We create natural
              fabric utility products that combine functionality, simplicity,
              and eco-conscious design. Driven by a commitment to quality and
              sustainability, Dangiz aims to bring meaningful, everyday
              solutions that positively impact lives and the planet.
            </p>

            <div>
              <a
                href="https://dangiz.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#14261C] hover:bg-[#1B6B42] text-[#FBF9F5] px-7 py-3.5 rounded-full font-medium text-sm transition-colors"
              >
                <span>Visit dangiz.com</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="row-span-2 aspect-[3/4] rounded-2xl overflow-hidden border border-[#E6DFD1] bg-[#F3EFE6]">
                <img
                  src="/assets/img/hero/hemp.jpg"
                  alt="Dangiz natural hemp lifestyle goods"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E6DFD1] bg-[#F3EFE6]">
                <img
                  src="/assets/img/hero/brand2.jpg"
                  alt="Dangiz sustainable fabric accessory"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E6DFD1] bg-[#F3EFE6]">
                <img
                  src="/assets/img/hero/DANGIZ-TRAY.jpg"
                  alt="Dangiz crafted natural tray"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default OurBrandMain;
