import { FunctionComponent } from "react";
import EmailButton from "../../EmailButton";

interface iHeroProps {}

const Hero: FunctionComponent<iHeroProps> = ({}) => {
  return (
    <div className="px-6 overflow-hidden h-[85vh]">
      <div className="w-full h-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto z-0 relative">
        <div className="flex flex-col items-center gap-2 w-full flex-1 text-center h-full justify-center">
          <div className="flex-1"></div>
          <h1 className="text-3xl md:text-6xl 2xl:text-7xl font-bold text-navy mt-2">
            Performance sampling for results driven brands
          </h1>
          <p className="text-navy font-medium mt-4 max-w-screen-sm mx-auto md:mx-0">
            Strategically crafted, hyper-targeted campaigns that fuel growth
          </p>
          <EmailButton className="mt-8" />
          <div className="flex-2"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
