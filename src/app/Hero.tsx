import { FunctionComponent } from "react";
import EmailButton from "./EmailButton";

interface iHeroProps {
  image?: React.ReactNode;
  title?: React.ReactNode | string;
  subtitle?: React.ReactNode | string;
  description?: React.ReactNode | string;
  cta?: React.ReactNode;
}

const Hero: FunctionComponent<iHeroProps> = ({
  image,
  title,
  subtitle,
  description,
  cta,
}) => {
  return (
    <div className="px-6 overflow-hidden">
      <div className="w-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto z-0 relative flex flex-col-reverse md:grid grid-cols-16">
        <div className="w-full md:h-[80vh] flex items-center text-center md:text-left col-span-11">
          <div className="flex flex-col items-center md:items-start gap-2 md:text-left px-4 md:px-6 flex-shrink-0 pt-12 pb-8 max-w-full">
            <h1 className="text-3xl md:text-6xl 2xl:text-7xl font-bold text-navy mt-2">
              {title}
            </h1>
            <h2 className="text-xs xl:text-sm 2xl:text-lg font-semibold text-white bg-slate-700 px-4 py-1.5 rounded-full mt-4">
              {subtitle || "The all-in-one consumer engagement platform"}
            </h2>
            <p className="text-navy font-medium mt-4 max-w-screen-sm mx-auto md:mx-0">
              {description}
            </p>
            <EmailButton className="mt-8" />
          </div>
        </div>
        <div className="col-span-5 relative">
          <div className="md:w-[50vw] h-70 max-h-[100vw]  md:h-full md:absolute top-0 -left-20 pointer-events-none">
            {image}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
