import React from "react";
import PageHero from "../common/PageHero";

const SustainableHero = () => {
  return (
    <PageHero
      eyebrow="Circular & Climate-Positive"
      title="Sustainability"
      subtitle="Sustainability is a journey, not simply a destination."
      imageSrc="/assets/img/hero.jpg"
      imageAlt="Himalayan natural textile sustainability"
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Sustainability" }]}
    />
  );
};

export default SustainableHero;
