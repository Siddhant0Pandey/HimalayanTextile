import React from "react";
import PageHero from "../common/PageHero";

const HeroSection = () => {
  return (
    <PageHero
      eyebrow="Raw Botanicals & Protein Fibres"
      title="Fibres"
      subtitle="Earth-Friendly Fibres from the Heart of the Himalayas"
      imageSrc="/assets/img/Fiber/fiberbg.jpg"
      imageAlt="Natural Himalayan textile fibres"
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Fibres" }]}
    />
  );
};

export default HeroSection;
