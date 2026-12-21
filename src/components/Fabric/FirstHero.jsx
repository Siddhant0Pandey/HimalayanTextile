import React from "react";
import PageHero from "../common/PageHero";

const FirstHero = () => {
  return (
    <PageHero
      title="Fabric"
      subtitle="Handloom and machine-woven fabric from natural fibres."
      imageSrc="/assets/img/fabric/hero.jpg"
      imageAlt="Woven Himalayan natural textiles"
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Fabric" }]}
    />
  );
};

export default FirstHero;
