"use client";

import { FunctionComponent } from "react";
import Matrix from "./Matrix";

interface iHeroProps {}

const Hero: FunctionComponent<iHeroProps> = () => {
  return (
    <div className="w-full h-screen -mt-20 bg-cover bg-black">
      <Matrix />
      <div className="w-full bg-black/40 h-full px-6 pt-20">
        <div className="max-w-screen-lg 2xl:max-w-screen-xl w-full mx-auto flex flex-col items-center justify-center text-center h-full">
          <h1 className="text-4xl md:text-6xl max-w-screen-sm font-bold text-white text-shadow-xl/20">
            Bespoke Surveying Platform
          </h1>
          <p className="text-white font-medium max-w-screen-sm mx-auto opacity-80">
            Advanced surveying tools with built-in fraud detection. Flexible
            pricing that scales with your needs. Real-time analytics and
            reporting. Custom survey design and more.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
