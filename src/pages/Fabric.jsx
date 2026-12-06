import React from "react";
import FirstHero from "../components/Fabric/FirstHero";
import StorySection from "../components/Fabric/StorySection";
import MinimalisticCTA from "../components/Yarn/MinimalisticCTA";

export default function Fabric() {
  return (
    <div className="bg-[#FBF9F5] text-[#18201B]">
      <FirstHero />
      <StorySection />
      <MinimalisticCTA product_name="Fabric" />
    </div>
  );
}
