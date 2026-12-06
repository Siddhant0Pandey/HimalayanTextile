import React from "react";
import { collections } from "../data/fabricCollection";
import HeroSection from "./HeroSection";
import PhilosophySection from "./PhilosophySection";
import CollectionsSection from "./CollectionSection";

export default function StorySection() {
  return (
    <div>
      <HeroSection />
      <PhilosophySection />
      <CollectionsSection collections={collections} />
    </div>
  );
}
