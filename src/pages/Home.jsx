import React from "react";
import HeroTitle from "../components/home/HeroTitle";
import HeroSection from "../components/hero/HeroSection";
import AboutSection from "../components/home/AboutSection";
import ProcessSection from "../components/home/ProcessSection";
import CoreValues from "../components/home/CoreValues";
import ProductsSection from "../components/home/ProductsSection";
import WhatSetsUsApartHorizontal from "../components/home/WhatSetsUsApart";
import MyMap from "../components/map/MyMap";

function Home() {
  return (
    <div>
      <HeroTitle />
      <HeroSection />
      <AboutSection />
      <ProcessSection />
      <CoreValues />
      <ProductsSection />
      <WhatSetsUsApartHorizontal />
      <MyMap />
    </div>
  );
}

export default Home;
