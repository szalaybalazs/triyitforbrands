import Image from "next/image";
import { FunctionComponent } from "react";
import DemoButton from "./DemoButton";

interface iHeroProps {}

const Hero: FunctionComponent<iHeroProps> = () => {
  return (
    <div className="w-full overflow-hidden z-0 relative">
      <div className="md:absolute md:max-w-[60vw] h-[40vh] md:h-full top-0 bottom-0 right-0 w-full md:mask-l-from-40% md:mask-l-to-100%">
        <Image
          src="/assets/hero-placeholder.jpeg"
          alt="hero"
          width={1000}
          height={1000}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="w-full max-w-screen-lg 2xl:max-w-screen-xl mx-auto relative">
        <div className="w-full md:h-[80vh] flex items-center text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-2 md:text-left px-4 md:px-6 flex-shrink-0 pt-12 pb-8 max-w-full">
            <h1 className="text-3xl lg:text-4xl font-bold text-navy">
              The all-in-one
              <br />
              Market Research Platform
            </h1>
            <p className="text-navy font-medium">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
              quos.
            </p>
            <DemoButton className="mt-8" />
          </div>
        </div>
      </div>
    </div>
  );
  return (
    <div className="w-full flex-col flex items-center justify-center h-[80vh] overflow-hidden"></div>
  );
};

export default Hero;
