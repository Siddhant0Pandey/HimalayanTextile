import React from "react";
import PageHero from "../../common/PageHero";

const OurBrandHero = () => {
  return (
    <PageHero
      title="Our Brand"
      subtitle="Everyday natural-fabric goods from Dangiz, our lifestyle brand."
      imageSrc="/assets/img/brand-hero.jpg"
      imageAlt="Dangiz natural fiber lifestyle products"
      breadcrumbs={[
        { label: "Home", to: "/" },
        { label: "About", to: "/about" },
        { label: "Our Brand" },
      ]}
    />
  );
};

export default OurBrandHero;
