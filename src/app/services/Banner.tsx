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
      <div className="max-w-screen-lg 2xl:max-w-screen-xl mx-auto relative z-10">
        <div className="flex flex-col gap-2 mx-auto">
          <div className="flex items-center gap-2">
            {icon}
            <span className="text-navy/70 font-semibold">{name}</span>
          </div>
          <span className="text-3xl sm:text-4xl opacity-90 md:text-6xl sm:mt-4 mt-2 md:mt-8 font-bold">
            {title}
          </span>
          <span className="text-md md:text-lg mt-2 sm:mt-4 mb-8 md:mb-12 md:mt-8 max-w-96 md:max-w-screen-sm md:mx-0 text-navy font-medium">
            {description}
          </span>
          <DemoButton />
        </div>
      </div>
    </div>
  );
};

export default Banner;
