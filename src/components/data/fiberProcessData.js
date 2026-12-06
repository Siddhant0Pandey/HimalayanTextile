export const FIBER_LINKS = [
  { key: "nettle", name: "Nettle", path: "/Nettle" },
  { key: "hemp", name: "Hemp", path: "/Hemp" },
  { key: "flax", name: "Flax", path: "/flax" },
  { key: "jute", name: "Jute", path: "/jute" },
  { key: "cotton", name: "Cotton", path: "/cotton" },
  { key: "silk", name: "Silk", path: "/silk" },
  { key: "cactus", name: "Cactus", path: "/cactus" },
  { key: "banana", name: "Banana", path: "/banana" },
  { key: "wool", name: "Wool", path: "/wool" },
];

export const fiberProcessData = {
  nettle: {
    key: "nettle",
    name: "Nettle Fibre",
    title: "Nettle Fabric Creation Process",
    subtitle: "Wild-harvested Himalayan allo transformed through eleven traditional stages.",
    heroImage: "/assets/img/Fiber/nettle.jpg",
    ctaName: "Nettle Fibre",
    aboutHeading: "About Nettle Fabric",
    aboutText:
      "Nettle fabric has been traditionally made for centuries, particularly in Himalayan regions. This sustainable textile is known for its durability, natural antibacterial properties, and breathability. The process shown above illustrates the labor-intensive traditional methods that transform the wild nettle plant into functional, beautiful fabric.",
    steps: [
      {
        id: 1,
        title: "Peeling of Nettle Bark",
        description:
          "Carefully stripping the outer bark from nettle stalks to expose the valuable fibers beneath.",
        bgImage: "/assets/img/nettle/1.png",
      },
      {
        id: 2,
        title: "Drying Bark",
        description:
          "Initial drying process to remove moisture and prepare the bark for further processing.",
        bgImage: "/assets/img/nettle/2.1.png",
      },
      {
        id: 3,
        title: "Retting",
        description:
          "Controlled decomposition process that separates the fibrous material from the woody core.",
        bgImage: "/assets/img/nettle/3.1.png",
      },
      {
        id: 4,
        title: "Washing",
        description:
          "Thorough cleaning to remove impurities and residues from the retting process.",
        bgImage: "/assets/img/nettle/4.1.png",
      },
      {
        id: 5,
        title: "Beating with Wooden Club",
        description:
          "First mechanical softening of the fibers to break down their rigid structure.",
        bgImage: "/assets/img/nettle/5.1.png",
      },
      {
        id: 6,
        title: "Drying in the Sun",
        description:
          "Broken fibers are dried in direct sunlight for a full day to prepare for further processing.",
        bgImage: "/assets/img/nettle/6.1.png",
      },
      {
        id: 7,
        title: "Second Washing",
        description:
          "Additional washing to further remove impurities and prepare for final softening.",
        bgImage: "/assets/img/nettle/7.1.png",
      },
      {
        id: 8,
        title: "Second Beating",
        description:
          "Additional beating with wooden clubs to achieve optimal fiber softness and flexibility.",
        bgImage: "/assets/img/nettle/8.png",
      },
      {
        id: 9,
        title: "Hackling",
        description:
          "Combing the fibers to align them and remove any remaining short fibers or debris.",
        bgImage: "/assets/img/nettle/9.png",
      },
      {
        id: 10,
        title: "Spinning",
        description:
          "Transforming the prepared fibers into strong, consistent yarn ready for weaving.",
        bgImage: "/assets/img/nettle/10.jpg",
      },
      {
        id: 11,
        title: "Weaving Nettle Fabric",
        description:
          "Traditional methods combined with careful attention to detail create durable, sustainable nettle fabric.",
        bgImage: "/assets/img/nettle/11.jpg",
      },
    ],
  },

  hemp: {
    key: "hemp",
    name: "Hemp Fibre",
    title: "Hemp Fiber Creation Process",
    subtitle: "High-strength, carbon-negative bast fiber crafted without pesticides.",
    heroImage: "/assets/img/Fiber/hemp.jpg",
    ctaName: "Hemp Fibre",
    aboutHeading: "About Hemp Fabric",
    aboutText:
      "Hemp fabric is one of the oldest textile materials in human history, with evidence of its use dating back 10,000 years. Known for exceptional strength, durability, and breathability, hemp fabric becomes softer with each wash while maintaining its structural integrity. Hemp is also highly sustainable — it grows quickly without pesticides, requires minimal water, improves soil health, and is 100% biodegradable. The process above illustrates the traditional methods used to transform the versatile hemp plant into high-quality, eco-friendly textiles.",
    steps: [
      {
        id: 1,
        title: "Harvesting",
        description:
          "Hemp plants are cut and collected when they reach optimal maturity, usually 70-90 days after planting for fiber production.",
        bgImage: "/assets/img/Hemp/step1.png",
      },
      {
        id: 2,
        title: "Field Retting",
        description:
          "Cut hemp stalks are left in the field for 2-3 weeks, allowing dew, rain, and sun to begin breaking down the pectin binding the fibers.",
        bgImage: "/assets/img/Hemp/step4.png",
      },
      {
        id: 3,
        title: "Water Retting",
        description:
          "Alternatively, stalks are submerged in water (ponds, tanks, or slow-moving streams) to accelerate the breakdown of pectin through bacterial action.",
        bgImage: "/assets/img/Hemp/step5.png",
      },
      {
        id: 4,
        title: "Drying",
        description:
          "After retting, the stalks are thoroughly dried to stop the decomposition process and prepare for breaking.",
        bgImage: "/assets/img/Hemp/step3.png",
      },
      {
        id: 5,
        title: "Breaking",
        description:
          "The dried stalks are crushed between fluted rollers to break the woody core (hurd) into small pieces while preserving the long outer fibers.",
        bgImage: "/assets/img/Hemp/step6.png",
      },
      {
        id: 6,
        title: "Scutching",
        description:
          "The broken stalks are beaten to separate the broken hurds from the valuable long bast fibers.",
        bgImage: "/assets/img/Hemp/step6.1.png",
      },
      {
        id: 7,
        title: "Hackling",
        description:
          "Fibers are drawn through metal combs of increasing fineness to remove short fibers and align the long fibers in parallel.",
        bgImage: "/assets/img/Hemp/step7.png",
      },
      {
        id: 8,
        title: "Washing",
        description:
          "Fibers are washed to remove any remaining impurities and prepare them for processing into yarn.",
        bgImage: "/assets/img/Hemp/step8.png",
      },
      {
        id: 9,
        title: "Softening",
        description:
          "Natural or mechanical treatments are applied to soften the naturally crisp hemp fibers for textile applications.",
        bgImage: "/assets/img/Hemp/step9.png",
      },
      {
        id: 10,
        title: "Spinning",
        description:
          "The prepared fibers are spun into yarn of various thicknesses depending on the intended final product.",
        bgImage: "/assets/img/Hemp/step10.png",
      },
      {
        id: 11,
        title: "Weaving Hemp Fabric",
        description:
          "The spun hemp yarn is woven into fabric using traditional or modern weaving techniques to create durable textiles.",
        bgImage: "/assets/img/Hemp/step11.png",
      },
    ],
  },

  flax: {
    key: "flax",
    name: "Flax Fibre",
    title: "Flax Fiber Creation Process",
    subtitle: "Cool, breathable linen derived from resilient flax stems.",
    heroImage: "/assets/img/Fiber/flax.jpg",
    ctaName: "Flax Fibre",
    aboutHeading: "About Flax Fabric (Linen)",
    aboutText:
      "Flax has been cultivated for over 10,000 years, making it one of the oldest textile fibers in human history. The resulting fabric, linen, is renowned for its exceptional strength (30% stronger than cotton), remarkable durability, and natural luster that actually improves with age. Linen's most distinctive quality is its superior breathability and moisture-wicking properties, making it the premier fabric for hot climates. Environmentally, flax is considered one of the most sustainable textile crops as it requires minimal water, pesticides, and fertilizers to thrive. Every part of the flax plant can be utilized—fibers for textiles, seeds for linseed oil, and remaining parts for paper or insulation—creating virtually zero waste.",
    steps: [
      {
        id: 1,
        title: "Planting",
        description:
          "Flax seeds are sown densely in cool soil during early spring. In most regions, planting typically occurs between March and May, with cooler climates being ideal for flax cultivation.",
        bgImage: "/assets/img/flax/1.png",
      },
      {
        id: 2,
        title: "Growing",
        description:
          "Flax plants grow rapidly, reaching about 3-4 feet tall in just 100 days. The plants produce beautiful blue flowers that last only a day, and seed-containing bolls develop afterward.",
        bgImage: "/assets/img/flax/2.png",
      },
      {
        id: 3,
        title: "Harvesting",
        description:
          "Unlike most crops, flax is typically pulled from the ground rather than cut to preserve the full length of the valuable fibers. Harvesting occurs when the stems begin to turn yellow and the seed bolls are ripening.",
        bgImage: "/assets/img/flax/3.png",
      },
      {
        id: 4,
        title: "Retting",
        description:
          "Harvested flax undergoes retting, a process where bundles are submerged in water or laid in fields to allow bacteria and moisture to break down the pectin that binds the fibers to the woody stem.",
        bgImage: "/assets/img/flax/4.png",
      },
      {
        id: 5,
        title: "Breaking",
        description:
          "After retting and drying, the flax stems are broken using a flax break, which cracks the woody core without damaging the fibers, making it easier to separate them from the stem.",
        bgImage: "/assets/img/flax/5.png",
      },
      {
        id: 6,
        title: "Scutching",
        description:
          "The broken flax stems are scutched (beaten) to remove the broken woody parts (shives) from the fibers. This can be done by hand or machine, scraping away the unwanted material.",
        bgImage: "/assets/img/flax/6.png",
      },
      {
        id: 7,
        title: "Hackling",
        description:
          "The scutched fibers are drawn through metal combs called hackles, separating the short fibers (tow) from the long, valuable fibers (line). This process aligns and refines the fibers.",
        bgImage: "/assets/img/flax/7.png",
      },
      {
        id: 8,
        title: "Sorting",
        description:
          "Flax fibers are sorted based on quality, length, and fineness. The highest quality long fibers (line flax) are used for fine linen, while shorter fibers (tow) are used for coarser products.",
        bgImage: "/assets/img/flax/8.png",
      },
      {
        id: 9,
        title: "Spinning Preparation",
        description:
          "Before spinning, flax fibers are often softened by beating or natural treatments. The fibers are then formed into continuous ribbons called slivers.",
        bgImage: "/assets/img/flax/9.png",
      },
      {
        id: 10,
        title: "Drawing & Roving",
        description:
          "Multiple slivers are combined and drawn out to create a more uniform thickness and increase fiber alignment before being slightly twisted into roving, preparing the fibers for spinning.",
        bgImage: "/assets/img/flax/10.png",
      },
      {
        id: 11,
        title: "Spinning",
        description:
          "The prepared flax roving is spun into yarn through various methods. Traditionally, flax was wet-spun to produce a smoother, stronger yarn, though dry spinning is also used for certain applications.",
        bgImage: "/assets/img/flax/11.png",
      },
      {
        id: 12,
        title: "Weaving Linen Fabric",
        description:
          "The spun flax yarn is woven on looms into linen fabric using different weave patterns. The resulting textile is known for its exceptional coolness, absorbency, and natural luster.",
        bgImage: "/assets/img/flax/12.png",
      },
    ],
  },

  jute: {
    key: "jute",
    name: "Jute Fibre",
    title: "Jute Fiber Creation Process",
    subtitle: "The golden fiber — 100% biodegradable, carbon-absorbing, and resilient.",
    heroImage: "/assets/img/Fiber/jute.jpg",
    ctaName: "Jute Fibre",
    aboutHeading: "About Jute Fabric",
    aboutText:
      "Known as the 'Golden Fiber,' jute has been cultivated for centuries and is one of the most affordable natural fibers in the world. Celebrated for its remarkable tensile strength, biodegradability, and versatility, jute fibers are naturally lustrous with a golden to brownish sheen. Environmentally, jute is exceptionally sustainable — it requires minimal fertilizers and pesticides, enriches the soil, absorbs CO2 rapidly, and releases oxygen during cultivation. One hectare of jute plants can absorb up to 15 tons of carbon dioxide while releasing 11 tons of oxygen. Modern applications span home textiles, carpets, high-fashion accessories, composites, and geotextiles.",
    steps: [
      {
        id: 1,
        title: "Planting",
        description:
          "Jute cultivation begins with the sowing of seeds in well-prepared, nutrient-rich soil during the early monsoon season to take advantage of natural rainfall.",
        bgImage: "/assets/img/jute/1.png",
      },
      {
        id: 2,
        title: "Growing",
        description:
          "Once germinated, jute plants grow rapidly, reaching 10 to 12 feet within months in warm, humid climates while farmers tend weeding and thinning.",
        bgImage: "/assets/img/jute/2.png",
      },
      {
        id: 3,
        title: "Harvesting",
        description:
          "Jute is harvested in the flowering stage, 100 to 120 days after planting, when fiber strength and fineness are at their optimal balance.",
        bgImage: "/assets/img/jute/3.png",
      },
      {
        id: 4,
        title: "Bundling",
        description:
          "Cut stalks are tied into bundles and left in the field for a few days to shed excess moisture, ensuring uniform retting in the next stage.",
        bgImage: "/assets/img/jute/4.png",
      },
      {
        id: 5,
        title: "Retting",
        description:
          "Bundles are submerged in slow-moving water for 10 to 15 days so natural microbial action separates the bast fibers from the woody stalks.",
        bgImage: "/assets/img/jute/5.png",
      },
      {
        id: 6,
        title: "Stripping",
        description:
          "Once retting is complete, the outer fibers are stripped from the stalks by hand and washed in clean water to remove plant residue.",
        bgImage: "/assets/img/jute/6.png",
      },
      {
        id: 7,
        title: "Drying",
        description:
          "The stripped fibers are spread out or hung in the sun to dry thoroughly, naturally softening the fibers and preserving their golden sheen.",
        bgImage: "/assets/img/Fiber/jute.jpg",
      },
      {
        id: 8,
        title: "Grading & Sorting",
        description:
          "Dried fibers are graded based on length, color, strength, and fineness to ensure consistency across textile applications.",
        bgImage: "/assets/img/jute/8.png",
      },
      {
        id: 9,
        title: "Baling",
        description:
          "Sorted fibers are compressed into protective bales for clean storage and transport to spinning mills.",
        bgImage: "/assets/img/jute/9.png",
      },
      {
        id: 10,
        title: "Softening & Batching",
        description:
          "Raw jute fibers are softened with natural emulsions and batched across grades to achieve uniform spinning consistency.",
        bgImage: "/assets/img/jute/10.png",
      },
      {
        id: 11,
        title: "Carding & Drawing",
        description:
          "Softened fibers pass through carding and drawing systems to disentangle, align, and condense them into continuous slivers.",
        bgImage: "/assets/img/jute/11.png",
      },
      {
        id: 12,
        title: "Spinning",
        description:
          "Jute slivers are twisted and drawn into yarns of desired thickness and strength for carpets, bags, or blended textiles.",
        bgImage: "/assets/img/jute/12.png",
      },
      {
        id: 13,
        title: "Weaving",
        description:
          "Jute yarn is woven into fabric on handlooms or power looms for carpets, eco-friendly fashion, and home decor products.",
        bgImage: "/assets/img/jute/13.png",
      },
    ],
  },

  cotton: {
    key: "cotton",
    name: "Cotton Fibre",
    title: "Cotton Fiber Creation Process",
    subtitle: "Soft, breathable, hypoallergenic natural cellulose woven for everyday comfort.",
    heroImage: "/assets/img/Fiber/cotton2.jpg",
    ctaName: "Cotton Fibre",
    aboutHeading: "About Cotton Fabric",
    aboutImage: "/assets/img/Fiber/Cotton.jpg",
    aboutText:
      "Cotton has been cultivated for over 7,000 years and remains one of the most important natural fibers in the world, accounting for about 25% of global textile fiber use. Prized for its softness, breathability, and versatility, cotton fabric is hypoallergenic and naturally absorbs moisture, making it ideal for clothing in various climates. Sustainable organic cotton methods reduce environmental impact while maintaining the superior comfort and durability that has made cotton a staple in human civilization for millennia.",
    steps: [
      {
        id: 1,
        title: "Planting",
        description:
          "Cotton seeds are planted in warm soil when temperatures reach 60°F (16°C), typically between March and June.",
        bgImage: "/assets/img/cotton/1.png",
      },
      {
        id: 2,
        title: "Growing",
        description:
          "Cotton plants grow for 5-6 months, developing fruit called bolls that contain seeds surrounded by cotton fibers.",
        bgImage: "/assets/img/cotton/2.png",
      },
      {
        id: 3,
        title: "Harvesting",
        description:
          "When bolls burst open revealing fluffy white cotton, they are harvested cleanly from the mature plants.",
        bgImage: "/assets/img/cotton/3.png",
      },
      {
        id: 4,
        title: "Ginning",
        description:
          "Harvested cotton goes through ginning to cleanly separate the soft cotton lint fibers from the seeds.",
        bgImage: "/assets/img/cotton/4.png",
      },
      {
        id: 5,
        title: "Baling",
        description:
          "The separated cotton lint is compressed into tagged bales for orderly storage and mill delivery.",
        bgImage: "/assets/img/cotton/5.png",
      },
      {
        id: 6,
        title: "Classing",
        description:
          "Cotton fibers are graded based on color, length, strength, micronaire (fineness), and cleanliness.",
        bgImage: "/assets/img/cotton/6.png",
      },
      {
        id: 7,
        title: "Opening & Cleaning",
        description:
          "Bales are opened and cleaned to gently remove residual leaves, dust, and plant material.",
        bgImage: "/assets/img/cotton/7.png",
      },
      {
        id: 8,
        title: "Carding",
        description:
          "Fibers are aligned into a thin web and condensed into a continuous untwisted strand called a sliver.",
        bgImage: "/assets/img/cotton/8.png",
      },
      {
        id: 9,
        title: "Combing",
        description:
          "For finer yarns, the cotton sliver is combed to remove shorter fibers and straighten longer staples.",
        bgImage: "/assets/img/cotton/9.png",
      },
      {
        id: 10,
        title: "Drawing & Roving",
        description:
          "Multiple slivers are combined and drawn out for uniform thickness before twisting into roving.",
        bgImage: "/assets/img/cotton/10.png",
      },
      {
        id: 11,
        title: "Spinning",
        description:
          "Roving is drawn out and twisted into smooth, strong cotton yarn of the desired count.",
        bgImage: "/assets/img/cotton/11.png",
      },
      {
        id: 12,
        title: "Weaving Cotton Fabric",
        description:
          "Spun cotton yarn is woven on looms into breathable fabrics for apparel, bedding, and artisanal home textiles.",
        bgImage: "/assets/img/cotton/12.png",
      },
    ],
  },

  silk: {
    key: "silk",
    name: "Silk Fibre",
    title: "Silk Fiber Creation Process",
    subtitle: "The Queen of Textiles — luminous protein filaments reeled and woven with artistry.",
    heroImage: "/assets/img/Fiber/silk.jpg",
    ctaName: "Silk Fibre",
    aboutHeading: "About Silk Fabric",
    aboutText:
      "Known as the 'Queen of Textiles,' silk has been prized for over 5,000 years as one of the most luxurious and coveted natural fibers in the world. The allure of silk lies in its unmatched combination of softness, strength, and natural sheen, harvested from cocoons spun with continuous protein filaments up to 900 meters in length. Silk's natural temperature-regulating and hypoallergenic properties offer breathable comfort against sensitive skin, while ethical and Ahimsa ('peace silk') innovations continue to evolve sericulture for a responsible future.",
    steps: [
      {
        id: 1,
        title: "Egg Stage",
        description:
          "Silkworm eggs are carefully collected and stored in controlled conditions until hatching over 10-14 days.",
        bgImage: "/assets/img/silk/1.png",
      },
      {
        id: 2,
        title: "Larva Hatching",
        description:
          "Silkworm larvae emerge and feed exclusively on fresh, pesticide-free mulberry leaves.",
        bgImage: "/assets/img/silk/2.png",
      },
      {
        id: 3,
        title: "Feeding & Growth",
        description:
          "Over 4-6 weeks, silkworms grow through five molting stages until ready to spin their cocoons.",
        bgImage: "/assets/img/silk/3.png",
      },
      {
        id: 4,
        title: "Cocoon Formation",
        description:
          "Silkworms spin continuously for 2-3 days, creating a protective cocoon of up to 1,000 meters of continuous protein filament.",
        bgImage: "/assets/img/silk/4.png",
      },
      {
        id: 5,
        title: "Cocoon Selection",
        description:
          "Fresh cocoons are sorted for firmness, shape, and purity before silk extraction.",
        bgImage: "/assets/img/silk/5.png",
      },
      {
        id: 6,
        title: "Stifling",
        description:
          "Cocoons are treated with controlled warm air or steam to preserve the continuous filament.",
        bgImage: "/assets/img/silk/6.png",
      },
      {
        id: 7,
        title: "Softening",
        description:
          "Cocoons are steeped in hot water (95-97°C) to soften the natural sericin gum so filaments can unwind cleanly.",
        bgImage: "/assets/img/silk/7.png",
      },
      {
        id: 8,
        title: "Reeling",
        description:
          "Multiple softened cocoon filaments (4-8) are unwound and combined into a single continuous silk thread.",
        bgImage: "/assets/img/silk/8.png",
      },
      {
        id: 9,
        title: "Twisting & Winding",
        description:
          "Reeled silk threads are twisted to the required strength and wound neatly onto bobbins.",
        bgImage: "/assets/img/silk/9.png",
      },
      {
        id: 10,
        title: "Degumming",
        description:
          "Residual sericin gum is gently washed away, revealing silk's signature softness, lightness, and natural luster.",
        bgImage: "/assets/img/silk/10.png",
      },
      {
        id: 11,
        title: "Dyeing",
        description:
          "Silk's protein structure readily absorbs natural and low-impact dyes for rich, lasting color.",
        bgImage: "/assets/img/silk/11.png",
      },
      {
        id: 12,
        title: "Spinning & Preparation",
        description:
          "Dyed silk yarn is inspected, spooled, and organized onto warping beams for weaving.",
        bgImage: "/assets/img/silk/12.png",
      },
      {
        id: 13,
        title: "Weaving",
        description:
          "Silk yarn is woven on handlooms or precision looms into lustrous fabrics of timeless refinement.",
        bgImage: "/assets/img/silk/13.png",
      },
    ],
  },

  cactus: {
    key: "cactus",
    name: "Cactus Fibre",
    title: "Cactus Fiber Creation Process",
    subtitle: "Arid-resilient prickly pear biomass crafted into low-water vegan textiles.",
    heroImage: "/assets/img/Fiber/cactus.jpg",
    ctaName: "Cactus Fibre",
    aboutHeading: "About Cactus Fiber",
    aboutText:
      "Cactus fiber represents the cutting edge of sustainable textile innovation. Derived from the resilient prickly pear cactus, this fiber offers an eco-conscious alternative to synthetic and water-intensive natural fibers. Cultivated without pesticides or synthetic fertilizers and processed using low-impact biodegradable methods, the resulting material is soft, breathable, durable, and versatile—reducing water consumption and lowering carbon footprints across fashion and home furnishings.",
    steps: [
      {
        id: 1,
        title: "Cactus Cultivation",
        description:
          "Prickly pear cacti (Opuntia ficus-indica) thrive in arid regions with minimal water and zero pesticides.",
        bgImage: "/assets/img/cactus/1.png",
      },
      {
        id: 2,
        title: "Harvesting",
        description:
          "Mature cactus pads are carefully hand-harvested so the mother plant continues regenerating indefinitely.",
        bgImage: "/assets/img/cactus/2.png",
      },
      {
        id: 3,
        title: "Cleaning & Preparation",
        description:
          "Harvested pads are thoroughly cleaned to remove spines and surface debris prior to processing.",
        bgImage: "/assets/img/cactus/3.png",
      },
      {
        id: 4,
        title: "Juice Extraction",
        description:
          "Cleaned cactus pads are pressed to extract natural mucilaginous binders used in fiber formation.",
        bgImage: "/assets/img/cactus/4.png",
      },
      {
        id: 5,
        title: "Drying Process",
        description:
          "Cactus pulp is dried in thin layers using solar or low-energy drying systems.",
        bgImage: "/assets/img/cactus/5.png",
      },
      {
        id: 6,
        title: "Biomass Processing",
        description:
          "Dried cactus biomass is milled into a fine, uniform powder for biodegradable fiber production.",
        bgImage: "/assets/img/cactus/6.png",
      },
      {
        id: 7,
        title: "Fiber Formation",
        description:
          "Cactus powder is combined with natural binders and mechanically formed into continuous filaments.",
        bgImage: "/assets/img/cactus/7.png",
      },
      {
        id: 8,
        title: "Fiber Spinning",
        description:
          "Formed cactus fibers are spun into yarn retaining strength and supple flexibility.",
        bgImage: "/assets/img/cactus/8.png",
      },
      {
        id: 9,
        title: "Strengthening Treatment",
        description:
          "Spun cactus yarn receives natural enzymatic strengthening for lasting durability while staying biodegradable.",
        bgImage: "/assets/img/cactus/9.png",
      },
      {
        id: 10,
        title: "Quality Control",
        description:
          "Each batch is tested for tensile strength, elasticity, moisture absorption, and surface finish.",
        bgImage: "/assets/img/cactus/10.png",
      },
      {
        id: 11,
        title: "Natural Dyeing",
        description:
          "Fibers are colored using plant and mineral dyes without harmful synthetic chemicals.",
        bgImage: "/assets/img/cactus/11.png",
      },
      {
        id: 12,
        title: "Yarn Preparation",
        description:
          "Dyed cactus yarn is wound onto spools and organized by weight and tone for weaving.",
        bgImage: "/assets/img/cactus/12.png",
      },
      {
        id: 13,
        title: "Textile Production",
        description:
          "Cactus yarn is woven or knitted into supple, durable vegan textiles for fashion and upholstery.",
        bgImage: "/assets/img/cactus/13.png",
      },
    ],
  },

  banana: {
    key: "banana",
    name: "Banana Fibre",
    title: "Banana Fiber Creation Process",
    subtitle: "Zero-waste agricultural pseudostems transformed into silky, strong yarn.",
    heroImage: "/assets/img/Fiber/banana.jpg",
    ctaName: "Banana Fibre",
    aboutHeading: "About Banana Fiber",
    aboutText:
      "Banana fiber represents one of nature's most remarkable examples of zero-waste agriculture, transforming what was once considered agricultural waste into a premium sustainable textile. Extracted from the pseudostem of the banana plant, this fiber is biodegradable, naturally strong, lightweight, and breathable. Its largely mechanical extraction requires minimal chemical treatment, offering a lustrous golden sheen suited for textiles, rugs, home decor, and ethical fashion.",
    steps: [
      {
        id: 1,
        title: "Banana Plantation",
        description:
          "Banana plants (Musa species) reach maturity in 9-12 months, leaving fibrous pseudostems after fruit harvest.",
        bgImage: "/assets/img/banana/1.png",
      },
      {
        id: 2,
        title: "Pseudostem Harvesting",
        description:
          "After fruiting, the trunk-like pseudostems are harvested as circular raw material rather than agricultural waste.",
        bgImage: "/assets/img/banana/2.png",
      },
      {
        id: 3,
        title: "Cleaning & Sorting",
        description:
          "Pseudostems are cleaned of leaves and sorted by diameter and quality for uniform extraction.",
        bgImage: "/assets/img/banana/3.png",
      },
      {
        id: 4,
        title: "Fiber Extraction",
        description:
          "Decorticating tools scrape the outer leaf sheaths to release long, lustrous banana fiber strands.",
        bgImage: "/assets/img/banana/4.png",
      },
      {
        id: 5,
        title: "Washing & Drying",
        description:
          "Raw fibers are washed clean of sap and sun-dried to lock in tensile strength and natural sheen.",
        bgImage: "/assets/img/banana/5.png",
      },
      {
        id: 6,
        title: "Fiber Grading",
        description:
          "Dried strands are graded by length, fineness, and luster to pair premium fibers with fine textiles.",
        bgImage: "/assets/img/banana/6.png",
      },
      {
        id: 7,
        title: "Combing & Alignment",
        description:
          "Fibers are combed to remove short strands and align long filaments parallel for smooth spinning.",
        bgImage: "/assets/img/banana/7.png",
      },
      {
        id: 8,
        title: "Fiber Spinning",
        description:
          "Aligned banana fibers are spun into strong, flexible continuous yarn on hand or mechanical spindles.",
        bgImage: "/assets/img/banana/8.png",
      },
      {
        id: 9,
        title: "Yarn Treatment",
        description:
          "Natural softening finishes refine the handfeel for apparel, upholstery, and home textiles.",
        bgImage: "/assets/img/banana/9.png",
      },
      {
        id: 10,
        title: "Quality Testing",
        description:
          "Every batch is inspected for tensile strength, moisture performance, and color fastness.",
        bgImage: "/assets/img/banana/10.png",
      },
      {
        id: 11,
        title: "Natural Dyeing",
        description:
          "High cellulose content lets banana yarn absorb non-toxic plant dyes in rich, earthy tones.",
        bgImage: "/assets/img/banana/11.png",
      },
      {
        id: 12,
        title: "Yarn Finishing",
        description:
          "Dyed yarns are wound onto bobbins and checked for evenness before weaving.",
        bgImage: "/assets/img/banana/12.png",
      },
      {
        id: 13,
        title: "Textile Manufacturing",
        description:
          "Banana fiber yarn is woven into rugs, garments, and eco-textiles with unmistakable natural sheen.",
        bgImage: "/assets/img/banana/13.png",
      },
    ],
  },

  wool: {
    key: "wool",
    name: "Wool Fibre",
    title: "Wool Fiber Creation Process",
    subtitle: "Warm, elastic highland fleece sheared humanely and spun for generations.",
    heroImage: "/assets/img/Fiber/wool.jpg",
    ctaName: "Wool Fibre",
    aboutHeading: "About Wool Fiber",
    aboutText:
      "Wool fiber represents one of humanity's oldest and most versatile materials, with a history dating back thousands of years. Harvested from sheep, wool is a natural, renewable, and biodegradable fiber known for warmth, durability, and resilience. Unlike synthetic materials, wool absorbs moisture while insulating, and its crimped structure provides natural elasticity, wrinkle resistance, and odor control from traditional handspun yarns to modern textiles.",
    steps: [
      {
        id: 1,
        title: "Sheep Raising",
        description:
          "Highland sheep graze on natural mountain pastures, producing strong, consistent seasonal fleece.",
        bgImage: "/assets/img/wool/1.png",
      },
      {
        id: 2,
        title: "Wool Shearing",
        description:
          "Annual spring shearing humanely removes the fleece in one piece, prioritizing animal welfare and staple quality.",
        bgImage: "/assets/img/wool/2.png",
      },
      {
        id: 3,
        title: "Fleece Sorting",
        description:
          "Raw fleeces are graded by fineness and staple length to separate prime shoulder and back wool.",
        bgImage: "/assets/img/wool/3.png",
      },
      {
        id: 4,
        title: "Wool Scouring",
        description:
          "Gentle washing baths remove natural lanolin grease and field dust without harming fiber crimp.",
        bgImage: "/assets/img/wool/4.png",
      },
      {
        id: 5,
        title: "Drying Process",
        description:
          "Clean wool is dried under controlled airflow to preserve natural elasticity and loft.",
        bgImage: "/assets/img/wool/5.png",
      },
      {
        id: 6,
        title: "Fibre Cleaning",
        description:
          "Remaining botanical matter is separated cleanly to leave pure, smooth wool locks.",
        bgImage: "/assets/img/wool/6.png",
      },
      {
        id: 7,
        title: "Wool Combing",
        description:
          "Long fibers are combed parallel to remove short noils for fine, lustrous worsted yarns.",
        bgImage: "/assets/img/wool/7.png",
      },
      {
        id: 8,
        title: "Wool Carding",
        description:
          "Fibers are carded into an airy, lofty batt ideal for soft, insulating woolen yarns.",
        bgImage: "/assets/img/wool/8.png",
      },
      {
        id: 9,
        title: "Wool Spinning",
        description:
          "Prepared wool is spun on wheels or frames with tailored twist and ply for intended fabrics.",
        bgImage: "/assets/img/wool/9.png",
      },
      {
        id: 10,
        title: "Quality Control",
        description:
          "Spun wool yarn is tested for tensile strength, twist consistency, and evenness.",
        bgImage: "/assets/img/wool/10.png",
      },
      {
        id: 11,
        title: "Dyeing Process",
        description:
          "Wool yarn is dyed in lasting natural and low-impact hues, then rinsed and set.",
        bgImage: "/assets/img/wool/11.png",
      },
      {
        id: 12,
        title: "Yarn Finishing",
        description:
          "Dyed yarn is wound into hanks or cones and steamed to relax the twist before weaving.",
        bgImage: "/assets/img/wool/12.png",
      },
      {
        id: 13,
        title: "Textile Production",
        description:
          "Wool yarn is woven or knitted on looms into warm winter garments, blankets, and carpets.",
        bgImage: "/assets/img/wool/13.png",
      },
    ],
  },
};
