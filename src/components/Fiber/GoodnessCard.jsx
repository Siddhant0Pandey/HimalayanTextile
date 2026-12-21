import React from "react";

const GoodnessCard = ({ item }) => {
  const Icon = item.icon;
  return (
    <div className="h-full bg-[#F3EFE6] border border-[#E6DFD1] rounded-md p-6 flex flex-col justify-between hover:border-[#1B6B42]/40 transition-colors">
      <div>
        <h3 className="font-serif-display text-2xl font-semibold text-[#14261C] mb-2 flex items-center gap-2.5">
          <Icon className="w-5 h-5 shrink-0 text-[#1B6B42]" aria-hidden="true" />
          {item.title}
        </h3>
        <p className="text-sm text-[#525E56] leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
};

export default GoodnessCard;
