import Image from "next/image";
import { FunctionComponent } from "react";
import DemoButton from "./DemoButton";

interface iGlobeProps {}

const Globe: FunctionComponent<iGlobeProps> = () => {
  return (
    <div className="max-w-screen-2xl lg:max-w-unset mx-auto px-6 mt-16 pb-6">
      <div className="w-full h-full relative">
        <Image
          src="/assets/globe-placeholder.png"
          alt="globe"
          width={1000}
          height={1000}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white"></div>
      </div>
      <div className="flex flex-col max-w-screen-lg lg:max-w-screen-2xl mx-auto -mt-24 relative z-10">
        <h2 className="text-2xl md:text-3xl font-black text-navy text-center">
          Connect Globally
        </h2>
        <p className="text-navy font-medium mt-2 text-center max-w-screen-sm mx-auto">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Labore totam
          explicabo mollitia consequuntur ea sit architecto porro perferendis
          non enim. Tenetur, fugit soluta. Quos alias natus enim ex consequatur
          laudantium at dolorem!
        </p>
        <DemoButton />
      </div>
    </div>
  );
};

export default Globe;
