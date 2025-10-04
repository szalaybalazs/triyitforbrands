import { FunctionComponent } from "react";

interface iBannerProps {
  name: string;
  title: string;
  description: string;
}

const Banner: FunctionComponent<iBannerProps> = ({
  name,
  title,
  description,
}) => {
  return (
    <div className="w-full px-6 bg-gradient-to-b from-white to-slate-100">
      <div className="max-w-screen-lg 2xl:max-w-screen-2xl mx-auto">
        <div className="flex flex-col gap-2 mx-auto ">
          <span className="text-xs text-amber-500 font-semibold">{name}</span>
          <span className="text-2xl md:text-6xl text-navy font-bold">
            {title}
          </span>
          <span className="text-sm md:text-md mt-2 md:mt-4 max-w-96 mx-auto md:mx-0 text-navy font-medium">
            {description}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Banner;
