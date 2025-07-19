import React from "react";
import "./loading.css"; // For custom keyframes and mask animation

function Loading() {
  return (
    <div className="flex justify-center items-center h-screen bg-black">
      <div className="relative flex items-center justify-center text-white text-xl font-semibold font-[Poppins] scale-[2] loader-wrapper">
        <span className="loader-letter">M</span>
        <span className="loader-letter">y</span>
        <span className="loader-letter">&nbsp;</span>
        <span className="loader-letter">P</span>
        <span className="loader-letter">o</span>
        <span className="loader-letter">r</span>
        <span className="loader-letter">t</span>
        <span className="loader-letter">f</span>
        <span className="loader-letter">o</span>
        <span className="loader-letter">l</span>
        <span className="loader-letter">i</span>
        <span className="loader-letter">o</span>

        <div className="loader absolute inset-0 z-[1] bg-transparent"></div>
      </div>
    </div>
  );
}

export default Loading;
