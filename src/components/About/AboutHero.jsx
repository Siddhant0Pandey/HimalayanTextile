import React from "react";
import PageHero from "../common/PageHero";

const AboutHero = () => {
  return (
    <PageHero
      title="About Us"
      subtitle="Handwoven natural textiles from Rolpa and Kathmandu, since 1995."
      imageSrc="/assets/img/hero/4.jpg"
      imageAlt="Himalayan Textile workshop and natural fibers"
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
    />
  );
};

export default AboutHero;
