import React from "react";
import PageHero from "../common/PageHero";

const AboutHero = () => {
  return (
    <PageHero
      eyebrow="Heritage & Craftsmanship"
      title="About Us"
      subtitle="Sustainable by Nature. Stylish by Design."
      imageSrc="/assets/img/hero/4.jpg"
      imageAlt="Himalayan Textile workshop and natural fibers"
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]}
    />
  );
};

export default AboutHero;
