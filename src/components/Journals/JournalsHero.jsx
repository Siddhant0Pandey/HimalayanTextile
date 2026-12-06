import React from "react";
import PageHero from "../common/PageHero";

const JournalsHero = () => {
  return (
    <PageHero
      eyebrow="Editorial & Insights"
      title="Our Journals"
      subtitle="The Fabric of Thought and Innovation"
      imageSrc="/assets/img/journals-hero.jpg"
      imageAlt="Textile research and Himalayan journal stories"
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Journals" }]}
    />
  );
};

export default JournalsHero;
