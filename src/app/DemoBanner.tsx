"use client";

import Image from "next/image";
import type { FunctionComponent } from "react";
import EmailButton from "./EmailButton";
import { useGradient } from "./hooks/useCanvas";

interface iDemoBannerProps {
  src?: string;
}

const DemoBanner: FunctionComponent<iDemoBannerProps> = ({ src }) => {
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
        <div className="flex p-6 md:p-10 gap-x-8 z-10 relative items-center">
          <div className="col-span-3 hidden md:block">
            <Image
              src={src ?? "/assets/readytoengage-platformpage-circle.png"}
              width={1000}
              height={1000}
              alt="Schedule a demo"
              className="object-cover rounded-full size-86"
            />
          </div>
          <div className="flex-1 col-span-3">
            <h3 className="text-lg md:text-2xl lg:text-4xl font-[550]">
              Ready to engage your target audience?
            </h3>
            <p className="text-sm opacity-80 font-medium mt-2">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis
              quos ullam cumque pariatur iure nisi consequuntur et, nostrum
              culpa voluptas alias dolorum, fuga quaerat!
            </p>
            <div className="mt-8 w-fit">
              <EmailButton className="bg-navy/70 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoBanner;
