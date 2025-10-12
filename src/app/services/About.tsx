import { OneWavesSolid } from "@mynaui/icons-react";
import Image from "next/image";
import { FunctionComponent } from "react";

interface iAboutProps {}

const About: FunctionComponent<iAboutProps> = () => {
  return (
    <div className="px-6">
      <div className="max-w-screen-lg mx-auto 2xl:max-w-screen-xl w-full flex flex-col md:flex-row gap-x-6 gap-y-10 md:gap-8 mt-32 mb-24">
        <div className="flex-2">
          <Image
            src="/assets/placeholder.jpg"
            alt="Company"
            width={1000}
            height={1000}
            className="block object-cover"
          />
        </div>
        <div className="flex-3 flex flex-col justify-center py-8">
          <div className="flex items-center flex-col md:flex-row gap-2 justify-center md:justify-start">
            <OneWavesSolid className="size-16 md:size-12 text-navy" />
            <h2 className="text-2xl md:text-3xl font-bold text-navy text-center md:text-left">
              Best in class
            </h2>
          </div>
          <p className="text-navy font-medium mt-2 md:mt-4 text-center md:text-left">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Esse,
            sapiente impedit et enim dicta cupiditate vitae rem libero
            perspiciatis quia veniam porro unde adipisci labore maxime accusamus
            ea similique, aliquam aliquid cumque!
          </p>
          <div className="flex items-center mt-12 md:mt-8">
            <div className="flex-1 flex flex-col items-center">
              <strong className="text-2xl font-bold">55</strong>
              <span className="text-md font-medium text-slate-700">brands</span>
            </div>
            <div className="h-full min-h-8 flex-shrink-0 w-px bg-slate-200"></div>
            <div className="flex-1 flex flex-col items-center">
              <strong className="text-2xl font-bold">55</strong>
              <span className="text-md font-medium text-slate-700">brands</span>
            </div>
            <div className="h-full min-h-8 w-px bg-slate-200"></div>
            <div className="flex-1 flex flex-col items-center">
              <strong className="text-2xl font-bold">55</strong>
              <span className="text-md font-medium text-slate-700">brands</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
