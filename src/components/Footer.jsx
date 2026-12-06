import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0D1912] text-[#FBF9F5] border-t border-[#B88A44]/20 mt-auto">
      <div className="editorial-container py-16 md:py-20">
        {/* Top Editorial Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/assets/img/logo/logo1.png"
                alt="Himalayan Textile Industries"
                loading="lazy"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="font-serif-display text-2xl md:text-3xl leading-snug text-[#FBF9F5]/95 max-w-md">
              Crafting threads of culture, sustainability, and craftsmanship since
              the Himalayas met the loom.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1B6B42] text-[#FBF9F5] text-sm font-medium hover:bg-[#248554] transition-colors"
              >
                <span>Start an Inquiry</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-[#FBF9F5]/90 text-sm font-medium hover:border-[#B88A44] hover:text-[#FBF9F5] transition-colors"
              >
                <span>Our Heritage</span>
              </Link>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="footer-nav-grid lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-[#B88A44] font-semibold">
                Materials
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FBF9F5]/75">
                <li>
                  <Link
                    to="/fiber"
                    className="hover:text-[#FBF9F5] transition-colors"
                  >
                    Natural Fibres
                  </Link>
                </li>
                <li>
                  <Link
                    to="/yarn"
                    className="hover:text-[#FBF9F5] transition-colors"
                  >
                    Hand &amp; Machine Yarn
                  </Link>
                </li>
                <li>
                  <Link
                    to="/fabric"
                    className="hover:text-[#FBF9F5] transition-colors"
                  >
                    Handloom Fabrics
                  </Link>
                </li>
                <li>
                  <Link
                    to="/Nettle"
                    className="hover:text-[#FBF9F5] transition-colors"
                  >
                    Himalayan Nettle
                  </Link>
                </li>
                <li>
                  <Link
                    to="/Hemp"
                    className="hover:text-[#FBF9F5] transition-colors"
                  >
                    Organic Hemp
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-[#B88A44] font-semibold">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FBF9F5]/75">
                <li>
                  <Link
                    to="/about"
                    className="hover:text-[#FBF9F5] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/our-story"
                    className="hover:text-[#FBF9F5] transition-colors"
                  >
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link
                    to="/our-brand"
                    className="hover:text-[#FBF9F5] transition-colors"
                  >
                    Our Brand (Dangiz)
                  </Link>
                </li>
                <li>
                  <Link
                    to="/sustainable"
                    className="hover:text-[#FBF9F5] transition-colors"
                  >
                    Sustainability
                  </Link>
                </li>
                <li>
                  <Link
                    to="/journals"
                    className="hover:text-[#FBF9F5] transition-colors"
                  >
                    Journals
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-4">
              <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-[#B88A44] font-semibold">
                Connect
              </h3>
              <ul className="space-y-3 text-sm text-[#FBF9F5]/75">
                <li className="flex items-start gap-2.5">
                  <Mail
                    className="w-4 h-4 text-[#B88A44] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href="mailto:info@himalayantextile.com"
                    className="hover:text-[#FBF9F5] transition-colors break-all"
                  >
                    info@himalayantextile.com
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone
                    className="w-4 h-4 text-[#B88A44] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href="tel:+9779841933455"
                    className="hover:text-[#FBF9F5] transition-colors"
                  >
                    +977 9841933455
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#B88A44] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Liwang 02, Rolpa 22100, Nepal</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FBF9F5]/55">
          <p>
            &copy; {new Date().getFullYear()} Himalayan Textile Industries. All
            rights reserved.
          </p>
          <p className="tracking-wide">
            Sustainable Threads for a Better World · Nepal Since 1995
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
