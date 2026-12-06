import React from "react";
import JournalsHero from "../components/Journals/JournalsHero";
import JournalsContent from "../components/Journals/JournalsContent";

function Journals() {
  return (
    <div className="bg-[#FBF9F5] text-[#18201B]">
      <JournalsHero />
      <JournalsContent />
    </div>
  );
}

export default Journals;
