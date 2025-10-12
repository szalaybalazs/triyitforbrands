"use client";

import { ArrowRight } from "@mynaui/icons-react";
import Image from "next/image";
import { FunctionComponent } from "react";
import { useGradient } from "./hooks/useCanvas";

interface iDemoBannerProps {}

const DemoBanner: FunctionComponent<iDemoBannerProps> = () => {
  const canvasRef = useGradient();
  return (
    <div className="px-6 mb-12 mt-12 relative">
      <div className="max-w-screen-lg 2xl:max-w-screen-xl w-full mx-auto bg-navy rounded-[15px] text-white relative overflow-hidden">
        <canvas
          ref={canvasRef}
          width={3200}
          height={240}
          className="absolute w-full h-full scale-125 left-0 top-0 blur-xl"
        />
        <div className="grid md:grid-cols-5 p-6 md:p-10 gap-x-8 z-10 relative items-center">
          <div className="flex-1 col-span-3">
            <h3 className="text-lg md:text-2xl font-[550]">Request a demo!</h3>
            <p className="text-sm opacity-80 font-medium mt-2">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis
              quos ullam cumque pariatur iure nisi consequuntur et, nostrum
              culpa voluptas alias dolorum, fuga quaerat!
            </p>
            <button className="w-fit mt-8 bg-brand rounded-full pl-6 pr-3 py-2 font-semibold flex items-center gap-2 pointer group md:hover:opacity-95">
              Request a Demo
              <ArrowRight className="size-5 stroke-[2.5px] md:group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>
          <div className="col-span-2 hidden md:block">
            <Image
              src="/assets/placeholder.jpg"
              width={1000}
              height={1000}
              alt="Schedule a demo"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoBanner;
