import React, { Suspense, lazy } from "react";
import HeroTitle from "../components/home/HeroTitle";
import HeroSection from "../components/hero/HeroSection";
import AboutSection from "../components/home/AboutSection";
import ProcessSection from "../components/home/ProcessSection";
import CoreValues from "../components/home/CoreValues";
import ProductsSection from "../components/home/ProductsSection";
import WhatSetsUsApartHorizontal from "../components/home/WhatSetsUsApart";

// Leaflet + map code is the heaviest part of Home and sits at the very bottom.
const MyMap = lazy(() => import("../components/map/MyMap"));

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
      <Suspense fallback={<div className="min-h-[600px] bg-[#FBF9F5]" />}>
        <MyMap />
      </Suspense>
    </div>
  );
}

export default Home;
