import React from "react";
import YarnCollection from "./YarnCollection";
import YarnProcess from "./YarnProcess";
import MinimalisticCTA from "./MinimalisticCTA";

export default function YarnOfferings() {
  return (
    <div>
      <YarnCollection />
      <YarnProcess />
      <MinimalisticCTA product_name="Yarn" />
    </div>
  );
}
