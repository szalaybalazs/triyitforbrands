import Image from "next/image";
import { FunctionComponent } from "react";

const steps = [
  {
    title: "Choose your ideal target audience",
    image: "/assets/samplesmart/timeline/step-1.png",
  },
  {
    title: "Align objectives to maximise returns",
    image: "/assets/samplesmart/timeline/step-2.png",
  },
  {
    title: "Send us your stock + share brand assets",
    image: "/assets/samplesmart/timeline/step-3.png",
  },
  {
    title: "Measure success with performance reporting",
    image: "/assets/samplesmart/timeline/step-4.png",
  },
];

interface iHeroProps {}

const Timeline: FunctionComponent<iHeroProps> = ({}) => {
  return (
    <div className="px-6 overflow-hidden">
      <div className="w-full h-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto z-0 relative">
        <div className="flex flex-col items-center gap-2 w-full flex-1 text-center h-full justify-center">
          <h2 className="text-2xl md:text-4xl 2xl:text-5xl font-bold text-navy mt-2 text-center max-w-screen-sm mx-auto">
            Deploy Performance Sampling Performance Sampling in 4 super simple
            steps
          </h2>
          <div className="w-full grid md:grid-cols-4 mt-12">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="flex flex-row-reverse md:flex-col"
              >
                <div className="p-4 flex-1 flex md:flex-col items-center gap-4">
                  <Image
                    src={step.image}
                    alt={step.title}
                    width={1000}
                    height={1000}
                    className="object-cover rounded-md size-32"
                  />
                  <h3 className="font-semibold text-sm md:text-base text-navy mt-2 text-left md:text-center">
                    {step.title}
                  </h3>
                </div>
                <div className="w-12 md:w-full flex items-center justify-center relative">
                  <div className="size-6 border-4 border-slate-200 rounded-full z-10 relative bg-white"></div>
                  {i < steps.length - 1 && (
                    <div className="h-full md:h-1 w-1 bg-slate-200 md:w-full absolute top-1/2 md:-translate-y-1/2 md:left-1/2"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
