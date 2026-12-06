import React, { useEffect, useRef, useState } from "react";
import { MapPin, X } from "lucide-react";

const countries = [
  { name: "India", left: 68, top: 50 },
  { name: "United States", left: 22, top: 35 },
  { name: "Canada", left: 20, top: 25 },
  { name: "Belgium", left: 48, top: 30 },
  { name: "Spain", left: 45, top: 35 },
  { name: "Netherlands", left: 49, top: 28 },
  { name: "England", left: 44, top: 30 },
  { name: "Germany", left: 46, top: 32 },
  { name: "Uruguay", left: 29, top: 75 },
  { name: "Brazil", left: 28, top: 60 },
  { name: "Italy", left: 48, top: 38 },
  { name: "Japan", left: 85, top: 38 },
  { name: "South Korea", left: 82, top: 38 },
  { name: "Australia", left: 82, top: 75 },
];

const AnimatedMapPins = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedCountry && !dialog.open) {
      dialog.showModal();
    } else if (!selectedCountry && dialog.open) {
      dialog.close();
    }
  }, [selectedCountry]);

  return (
    <div className="rounded-3xl bg-[#F3EFE6] border border-[#E6DFD1] p-5 md:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#B88A44] font-semibold">
            Global Footprint
          </p>
          <h3 className="font-serif-display text-2xl md:text-3xl font-semibold text-[#14261C]">
            Where Our Threads Travel
          </h3>
        </div>
        <p className="text-xs text-[#525E56]">
          Select any pin or destination below
        </p>
      </div>

      {/* World Map */}
      <div className="relative w-full rounded-2xl overflow-hidden border border-[#E6DFD1] bg-[#FBF9F5]">
        <img
          src="/assets/MAP.png"
          alt="World trade map showing Himalayan Textile export countries"
          loading="lazy"
          className="w-full h-auto block"
        />

        <div className="absolute inset-0">
          {countries.map((country) => (
            <button
              key={country.name}
              type="button"
              onClick={() => setSelectedCountry(country)}
              aria-label={`View trade destination: ${country.name}`}
              title={country.name}
              style={{
                left: `${country.left}%`,
                top: `${country.top}%`,
                transform: "translate(-50%, -100%)",
              }}
              className="group absolute w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#FBF9F5] border border-[#1B6B42]/40 shadow-md flex items-center justify-center hover:scale-125 transition-transform cursor-pointer z-10 hover:z-20"
            >
              <img
                src="/assets/img/hempp.svg"
                alt=""
                className="w-4 h-4 md:w-5 md:h-5 object-contain"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Country Pills */}
      <div className="flex flex-wrap gap-2">
        {countries.map((country) => (
          <button
            key={country.name}
            type="button"
            onClick={() => setSelectedCountry(country)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FBF9F5] border border-[#E6DFD1] text-xs font-medium text-[#18201B] hover:border-[#1B6B42] hover:text-[#1B6B42] transition-colors cursor-pointer"
          >
            <MapPin className="w-3 h-3 text-[#B88A44]" aria-hidden="true" />
            <span>{country.name}</span>
          </button>
        ))}
      </div>

      {/* Native Accessible Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedCountry(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedCountry(null);
        }}
        className="m-auto rounded-3xl bg-[#FBF9F5] text-[#18201B] border border-[#E6DFD1] p-0 max-w-sm w-[calc(100%-2rem)] shadow-2xl backdrop:bg-[#0D1912]/60 backdrop:backdrop-blur-xs"
      >
        {selectedCountry && (
          <div className="p-8 text-center relative">
            <button
              type="button"
              onClick={() => setSelectedCountry(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#E6DFD1] flex items-center justify-center text-[#525E56] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="w-14 h-14 rounded-full bg-[#E8F2EC] border border-[#1B6B42]/20 mx-auto mb-4 flex items-center justify-center">
              <img
                src="/assets/img/hempp.svg"
                alt=""
                className="w-7 h-7 object-contain"
              />
            </div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#B88A44] font-semibold">
              Export Destination
            </p>
            <h4 className="font-serif-display text-3xl font-semibold text-[#14261C] mt-1">
              {selectedCountry.name}
            </h4>
            <p className="text-sm text-[#525E56] mt-2">
              Supplying natural Himalayan fibers, hand-spun yarns, and
              eco-friendly home textiles from Nepal.
            </p>
          </div>
        )}
      </dialog>
    </div>
  );
};

export default AnimatedMapPins;
