import React from "react";
import FiberCard from "./FiberCard";
import Reveal from "../common/Reveal";

const fiberData = [
  {
    id: 1,
    title: "Hemp Fibre",
    imageSrc: "/assets/img/Fiber/hemp.jpg",
    description:
      "Hemp fibre offers exceptional strength while remaining eco-friendly. Cultivated with minimal resources, it supports sustainable innovation in modern textiles and construction.",
    link: "/Hemp",
  },
  {
    id: 2,
    title: "Cotton Fibre",
    imageSrc: "/assets/img/Fiber/cotton2.jpg",
    description:
      "Soft and breathable cotton is a versatile natural fibre. Its comfort and absorbency make it ideal for everyday clothing and personal care products.",
    link: "/cotton",
  },
  {
    id: 3,
    title: "Flax Fibre",
    imageSrc: "/assets/img/Fiber/flax.jpg",
    description:
      "Flax produces linen, a lightweight and moisture-wicking fabric. Known for its durability and natural cooling properties, it's perfect for warm climates.",
    link: "/flax",
  },
  {
    id: 4,
    title: "Jute Fibre",
    imageSrc: "/assets/img/Fiber/jute.jpg",
    description:
      "Jute is among the most affordable natural fibres with low environmental impact. Its coarse texture makes it excellent for rugs, bags, and packaging materials.",
    link: "/jute",
  },
  {
    id: 5,
    title: "Nettle Fibre",
    imageSrc: "/assets/img/Fiber/nettle.jpg",
    description:
      "Nettle Fibre is strong, breathable, and eco-friendly. Traditionally used in Europe, it has resurfaced as a sustainable textile option with a silky texture similar to linen.",
    link: "/Nettle",
  },
  {
    id: 6,
    title: "Silk Fibre",
    imageSrc: "/assets/img/Fiber/silk.jpg",
    description:
      "Legendary for its lustrous appearance and smooth texture, silk remains one of the most luxurious natural fibres. Its protein structure gives it unique insulating properties.",
    link: "/silk",
  },
  {
    id: 7,
    title: "Cactus Fibre",
    imageSrc: "/assets/img/Fiber/cactus.jpg",
    description:
      "Cactus Fibre, derived mainly from prickly pear, is a sustainable and biodegradable alternative to leather. It's durable, flexible, and produced with minimal water usage.",
    link: "/cactus",
  },
  {
    id: 8,
    title: "Banana Fibre",
    imageSrc: "/assets/img/Fiber/banana.jpg",
    description:
      "Banana fibre is extracted from the banana plant's pseudostems. It's strong, lightweight, and biodegradable—used in textiles, ropes, and eco-conscious packaging.",
    link: "/banana",
  },
  {
    id: 9,
    title: "Wool Fibre",
    imageSrc: "/assets/img/Fiber/wool.jpg",
    description:
      "Wool is a natural protein fibre from sheep, prized for its warmth, elasticity, and moisture-wicking abilities. It's commonly used in garments, blankets, and insulation.",
    link: "/wool",
  },
];

const FiberMain = () => {
  return (
    <section className="py-20 md:py-28 bg-[#FBF9F5]">
      <div className="editorial-container">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold mb-3">
              Explore Nine Botanical &amp; Natural Sources
            </p>
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold text-[#14261C] mb-3">
              Natural Fibre Collection
            </h2>
            <p className="text-base text-[#525E56]">
              Exploring the Beauty and Versatility of Natural Fibres
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {fiberData.map((fiber, index) => (
            <Reveal key={fiber.id} delay={(index % 3) * 70}>
              <FiberCard {...fiber} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FiberMain;
