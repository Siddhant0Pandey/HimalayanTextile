import React from "react";
import PageHero from "../../common/PageHero";

const OurStoryHero = () => {
  return (
    <PageHero
      eyebrow="1995 — Present"
      title="Our Story"
      subtitle="Crafted by hands, cherished by hearts."
      imageSrc="/assets/img/HANDCARDING.jpg"
      imageAlt="Traditional hand carding of natural Himalayan fiber"
      breadcrumbs={[
        { label: "Home", to: "/" },
        { label: "About", to: "/about" },
        { label: "Our Story" },
      ]}
    />
  );
};

export default OurStoryHero;
