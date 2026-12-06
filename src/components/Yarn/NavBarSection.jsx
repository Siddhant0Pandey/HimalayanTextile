import React from "react";
import PageHero from "../common/PageHero";

const NavBarSection = () => {
  return (
    <PageHero
      eyebrow="Hand-Spun & Precision Spun"
      title="Yarn"
      subtitle="Spinning a Sustainable Future with Himalayan Yarns."
      imageSrc="/assets/img/yarn/hero_yarn.jpg"
      imageAlt="Himalayan natural spun yarns"
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Yarn" }]}
    />
  );
};

export default NavBarSection;
