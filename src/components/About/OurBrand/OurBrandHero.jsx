import React from "react";
import PageHero from "../../common/PageHero";

const OurBrandHero = () => {
  return (
    <PageHero
      eyebrow="Sister Concern · Dangi Group"
      title="Our Brand"
      subtitle="From Fiber to Fashion — Quality You Can Feel."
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
