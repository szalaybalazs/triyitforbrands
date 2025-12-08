import Image from "next/image";
import type { FunctionComponent } from "react";

const solutions = [
  {
    title: "Win New Shoppers",
    image: "https://placehold.co/1000x1000?text=Icon",
  },
  {
    title: "Grow Awareness",
    image: "https://placehold.co/1000x1000?text=Icon",
  },
  {
    title: "Secure Retail Listings",
    image: "https://placehold.co/1000x1000?text=Icon",
  },
  {
    title: "Gather Data & Insights",
    image: "https://placehold.co/1000x1000?text=Icon",
  },
  {
    title: "Collect Content",
    image: "https://placehold.co/1000x1000?text=Icon",
  },
];

type iHeroProps = {};

const Solutions: FunctionComponent<iHeroProps> = () => {
  return (
    <div className="px-6 overflow-hidden">
      <div className="w-full h-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto z-0 relative">
        <div className="flex flex-col items-center gap-2 w-full flex-1 text-center h-full justify-center">
          <h2 className="text-2xl md:text-4xl 2xl:text-5xl font-bold text-navy mt-2 text-center">
            Get more back from sampling
          </h2>
          <div
            className="w-full min-h-[80vh] flex items-center justify-center "
            style={{
              backgroundImage: `url(/assets/samplesmart/hero.png)`,
              backgroundSize: "contain",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/*<div className="flex flex-col gap-4">*/}
            {/*  <Image*/}
            {/*    src="/assets/samplesmart/solution.png"*/}
            {/*    alt="Win New Shoppers"*/}
            {/*    width={1000}*/}
            {/*    height={1000}*/}
            {/*    className="w-full h-full object-cover rounded-md"*/}
            {/*  />*/}
            {/*</div>*/}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Solutions;
