import React from "react";
import PageHero from "../common/PageHero";

const JournalsHero = () => {
  return (
    <PageHero
      title="Our Journals"
      subtitle="Notes on fibres, craft and sustainability."
      imageSrc="/assets/img/journals-hero.jpg"
      imageAlt="Textile research and Himalayan journal stories"
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Journals" }]}
    />
  );
};

export default JournalsHero;
