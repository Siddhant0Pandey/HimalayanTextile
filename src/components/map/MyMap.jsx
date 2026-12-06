import React, { useState } from "react";
import { Globe, MapPin } from "lucide-react";
import MapContainerComponent from "./MapContainerComponent";
import CountryInfo from "./CountryInfo";
import Reveal from "../common/Reveal";

const countries = [
  { lat: 18.6139, lng: 76.209, name: "India" },
  { lat: 40.7128, lng: -74.006, name: "United States" },
  { lat: 45.4215, lng: -75.6972, name: "Canada" },
  { lat: 50.8503, lng: 4.3517, name: "Belgium" },
  { lat: 40.4637, lng: -3.7492, name: "Spain" },
  { lat: 52.3676, lng: 4.9041, name: "Netherlands" },
  { lat: 51.5074, lng: -0.1278, name: "England" },
  { lat: 52.52, lng: 13.405, name: "Germany" },
  { lat: -34.9011, lng: -56.1645, name: "Uruguay" },
  { lat: -14.235, lng: -51.9253, name: "Brazil" },
  { lat: 40.8719, lng: 12.5674, name: "Italy" },
  { lat: 35.6762, lng: 139.6503, name: "Japan" },
  { lat: 37.5665, lng: 126.978, name: "South Korea" },
  { lat: -22.8688, lng: 138.2093, name: "Australia" },
];

const MyMap = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);

  const handleMarkerClick = (countryName) => {
    setSelectedCountry(countryName);
  };

  return (
    <section className="py-20 md:py-28 bg-[#FBF9F5]">
      <div className="editorial-container space-y-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B88A44] font-semibold">
                International Export Network
              </p>
              <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold text-[#14261C] leading-tight">
                Global Trade Flows
              </h2>
              <p className="text-[#525E56] text-base md:text-lg">
                Discover our growing trade around the world — connecting rural
                Nepalese artisans directly with ethical partners across four
                continents.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8F2EC] border border-[#1B6B42]/20 text-sm font-medium text-[#14261C] self-start">
              <Globe className="w-4 h-4 text-[#1B6B42]" aria-hidden="true" />
              <span>14 Key Export Destinations</span>
            </div>
          </div>
        </Reveal>

        {/* Country Selector Pills */}
        <div className="flex flex-wrap gap-2" aria-label="Export destinations">
          {countries.map((country) => {
            const active = selectedCountry === country.name;
            return (
              <button
                key={country.name}
                type="button"
                onClick={() => setSelectedCountry(country.name)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#14261C] text-[#FBF9F5] border-[#14261C]"
                    : "bg-[#F3EFE6] text-[#18201B] border-[#E6DFD1] hover:border-[#1B6B42]"
                }`}
              >
                <MapPin className="w-3 h-3 text-[#B88A44]" aria-hidden="true" />
                <span>{country.name}</span>
              </button>
            );
          })}
        </div>

        {/* Map Frame */}
        <div className="relative z-0 isolate rounded-3xl overflow-hidden border border-[#E6DFD1] shadow-lg bg-[#F3EFE6]">
          <MapContainerComponent
            countries={countries}
            onMarkerClick={handleMarkerClick}
          />
          <CountryInfo
            countryName={selectedCountry}
            onClose={() => setSelectedCountry(null)}
          />
        </div>
      </div>
    </section>
  );
};

export default MyMap;
