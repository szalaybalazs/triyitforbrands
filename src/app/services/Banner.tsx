"use client";

import { FunctionComponent } from "react";
import DemoButton from "../DemoButton";

interface iBannerProps {
  name: string;
  title: string;
  icon: React.ReactNode;
  description: string;
}

const Banner: FunctionComponent<iBannerProps> = ({
  name,
  title,
  icon,
  description,
}) => {
  return (
    <div className="w-full relative overflow-hidden px-6 bg-gradient-to-b from-white to-slate-50 pb-16 pt-12">
      {/* <canvas
        ref={canvasRef}
        width={3200}
        height={240}
        style={{
          clipPath: "polygon(0 0, 100% 0%, 100% 71%, 0% 100%)",
        }}
        className="absolute w-full h-full scale-100 left-0 top-0"
      /> */}
      <div className="max-w-screen-lg 2xl:max-w-screen-xl mx-auto relative z-10">
        <div className="flex flex-col gap-2 mx-auto">
          <div className="flex items-center gap-2">
            {icon}
            <span className="text-navy/70 font-bold">{name}</span>
          </div>
          <span className="text-2xl opacity-90 md:text-6xl mt-4 md:mt-8 mix-blend-color-burn font-black">
            {title}
          </span>
          <span className="text-md md:text-lg mt-4 md:mt-8 max-w-96 md:max-w-screen-sm mx-auto md:mx-0 text-navy font-medium">
            {description}
          </span>
          <DemoButton />
        </div>
      </div>
    </div>
  );
};

export default Banner;
