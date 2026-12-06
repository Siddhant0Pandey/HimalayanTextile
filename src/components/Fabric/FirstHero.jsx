import React from "react";
import PageHero from "../common/PageHero";

const FirstHero = () => {
  return (
    <PageHero
      eyebrow="Handloom & Sustainable Yardage"
      title="Fabric"
      subtitle="Weaving a Greener Future with Himalayan Textile"
      imageSrc="/assets/img/fabric/hero.jpg"
      imageAlt="Woven Himalayan natural textiles"
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Fabric" }]}
    />
  );
};

export default FirstHero;
