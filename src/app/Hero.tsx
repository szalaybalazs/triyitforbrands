import Image from "next/image";
import { FunctionComponent } from "react";
import DemoButton from "./DemoButton";

interface iHeroProps {}

const Hero: FunctionComponent<iHeroProps> = () => {
  return (
    <div className="w-full flex-col flex items-center justify-center h-[80vh] overflow-hidden">
      <div className="flex-2 bg-red-500 w-full overflow-hidden">
        <Image
          src="/assets/hero-placeholder.jpeg"
          alt="hero"
          width={1000}
          height={1000}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col items-center gap-2 text-center px-6 flex-shrink-0 pt-12 pb-8">
        <h1 className="text-3xl lg:text-4xl font-black text-navy">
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
  );
};

export default Hero;
