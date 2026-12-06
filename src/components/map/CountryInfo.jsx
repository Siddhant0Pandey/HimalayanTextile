import React from "react";
import { X } from "lucide-react";

const CountryInfo = ({ countryName, onClose }) => {
  if (!countryName) return null;

  return (
    <div className="absolute bottom-4 left-4 z-[1000] max-w-xs rounded-2xl bg-[#FBF9F5]/95 backdrop-blur-md border border-[#E6DFD1] p-4 shadow-xl flex items-start justify-between gap-4">
      <div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#B88A44] font-semibold">
          Active Export Partner
        </p>
        <h3 className="font-serif-display text-2xl font-semibold text-[#14261C] mt-0.5">
          {countryName}
        </h3>
        <p className="text-xs text-[#525E56] mt-1">
          Sourcing natural Himalayan fibers, yarns, and artisan textiles from
          Nepal.
        </p>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss country details"
          className="p-1.5 rounded-full hover:bg-[#E6DFD1] text-[#525E56] cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

export default CountryInfo;
