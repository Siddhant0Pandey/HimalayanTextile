import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../common/Reveal";

const products = [
  {
    category: "Fibre",
    to: "/fiber",
    cta: "Explore All Fibres",
    description:
      "Explore various textile fibres including natural options such as banana, silk, hemp, and more.",
    items: [
      { name: "Banana", img: "/assets/img/processmaterials/bananafiber.jpg" },
      { name: "Hemp", img: "/assets/img/processmaterials/hempfiber.png" },
      { name: "Silk", img: "/assets/img/processmaterials/silkfiber.jpg" },
    ],
  },
  {
    category: "Fabric",
    to: "/fabric",
    cta: "Explore All Fabrics",
    description:
      "Discover our range of fabrics from pure materials to blends, including hemp, flax, and nettle fabrics.",
    items: [
      { name: "Hemp", img: "/assets/img/processmaterials/hempfabric.jpg" },
      { name: "Nettle", img: "/assets/img/processmaterials/nettlefabric.jpg" },
      { name: "Flax", img: "/assets/img/processmaterials/flaxfabric.jpg" },
    ],
  },
  {
    category: "Yarn",
    to: "/yarn",
    cta: "Explore All Yarns",
    description:
      "A wide selection of yarns used in textile manufacturing including hemp, and nettle yarns.",
    items: [
      { name: "Nettle", img: "/assets/img/processmaterials/nettleyarn.jpg" },
      { name: "Silk", img: "/assets/img/processmaterials/silkyarn.jpg" },
      { name: "Hemp", img: "/assets/img/processmaterials/hempyarn.jpg" },
    ],
  },
];

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const current = products[activeTab];

  return (
    <section className="py-20 md:py-28 bg-[#FBF9F5] border-b border-[#E6DFD1]">
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
                Material Catalogue
              </p>
              <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold text-[#14261C] leading-tight">
                Pure Himalayan Materials
              </h2>
            </div>

            {/* Category Tabs */}
            <div
              className="inline-flex p-1.5 rounded-full bg-[#F3EFE6] border border-[#E6DFD1] self-start"
              role="tablist"
              aria-label="Material categories"
            >
              {products.map((prod, idx) => (
                <button
                  key={prod.category}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === idx}
                  onClick={() => setActiveTab(idx)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                    activeTab === idx
                      ? "bg-[#14261C] text-[#FBF9F5] shadow-xs"
                      : "text-[#525E56] hover:text-[#14261C]"
                  }`}
                >
                  {prod.category}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="rounded-3xl bg-[#F3EFE6] border border-[#E6DFD1] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#1B6B42] font-semibold">
                Category 0{activeTab + 1}
              </span>
              <h3 className="font-serif-display text-3xl md:text-4xl font-semibold text-[#14261C]">
                {current.category}
              </h3>
              <p className="text-[#525E56] text-base leading-relaxed">
                {current.description}
              </p>
              <Link
                to={current.to}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#1B6B42] text-[#FBF9F5] text-sm font-medium hover:bg-[#14261C] transition-colors"
              >
                <span>{current.cta}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {current.items.map((item) => (
                <Link
                  key={`${current.category}-${item.name}`}
                  to={current.to}
                  className="group bg-[#FBF9F5] border border-[#E6DFD1] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all"
                >
                  <div className="aspect-square overflow-hidden bg-[#E6DFD1]">
                    <img
                      src={item.img}
                      alt={`${item.name} ${current.category}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <span className="font-serif-display text-xl font-semibold text-[#14261C]">
                      {item.name}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 text-[#1B6B42] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
