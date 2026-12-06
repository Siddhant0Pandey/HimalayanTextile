import React from "react";

const GoodnessCard = ({ item }) => {
  const Icon = item.icon;
  return (
    <div className="h-full bg-[#F3EFE6] border border-[#E6DFD1] rounded-2xl p-6 flex flex-col justify-between hover:border-[#1B6B42]/40 transition-colors">
      <div className="w-11 h-11 rounded-xl bg-[#E8F2EC] text-[#1B6B42] flex items-center justify-center text-lg mb-5">
        <Icon aria-hidden="true" />
      </div>
      <div>
        <h3 className="font-serif-display text-2xl font-semibold text-[#14261C] mb-2">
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
