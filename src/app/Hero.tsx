import Image from "next/image";
import { FunctionComponent } from "react";
import EmailButton from "./EmailButton";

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
            <h2 className="text-sm lg:text-base xl:text-lg font-semibold text-white bg-brand px-4.5 py-1.5 rounded-lg mt-4">
              The all-in-one consumer engagement platform
            </h2>
            <h1 className="text-3xl lg:text-6xl xl:text-8xl font-bold text-navy mt-2">
              A faster way to 
              <br /> fuel brand growth
            </h1>
            <p className="text-navy font-medium mt-4 max-w-screen-sm mx-auto md:mx-0">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Dignissimos hic magni alias cumque, recusandae dolore autem odit
              laudantium vel magnam?
            </p>
            <EmailButton className="mt-8" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
