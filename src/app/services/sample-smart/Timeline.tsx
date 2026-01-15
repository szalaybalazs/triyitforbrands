"use client";

import { cn } from "@/app/cn";
import Image from "next/image";
import { type FunctionComponent, useState } from "react";

const slides = [
  {
    id: 1,
    title: "Choose your ideal target audience",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    image: "/assets/samplesmart/timeline/step-1.svg",
  },
  {
    id: 2,
    title: "Align objectives to maximise returns",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    image: "/assets/samplesmart/timeline/step-2.svg",
  },
  {
    id: 3,
    title: "Send us your stock + share brand assets",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
    image: "/assets/samplesmart/timeline/step-3.svg",
  },
  {
    id: 4,
    title: "Measure success with performance reporting",
    description:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.",
    image: "/assets/samplesmart/timeline/step-4.svg",
  },
];

const Timeline: FunctionComponent = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <div className="px-6 py-16 overflow-hidden bg-white">
      <div className="w-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div className="relative w-full aspect-square md:aspect-[4/3] flex items-center justify-center bg-slate-50 rounded-3xl p-8">
             {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={cn(
                        "absolute inset-0 flex items-center justify-center transition-opacity duration-500 ease-in-out p-8",
                        activeSlide === index ? "opacity-100 relative" : "opacity-0 absolute"
                    )}
                >
                    <Image
                        src={slide.image}
                        alt={slide.title}
                        width={600}
                        height={400}
                        className="w-full h-full object-contain drop-shadow-xl"
                    />
                </div>
             ))}
          </div>

          {/* Right Side - Content */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="text-sm font-bold tracking-wider text-slate-500 uppercase">
                How it works
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-navy mt-2">
                Deploy Performance Sampling is 4 super simple steps
              </h2>
              <p className="text-slate-600 mt-4 text-lg">
                From finding creators to seeing high-quality content flowing
                onto your PDPs, we make your sampling campaigns seamless.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  onClick={() => setActiveSlide(index)}
                  onMouseEnter={() => setActiveSlide(index)}
                  className={cn(
                    "cursor-pointer p-6 rounded-r-xl border-l-4 transition-all duration-300 ease-in-out",
                    activeSlide === index
                      ? "bg-slate-50 border-brand shadow-sm"
                      : "border-transparent hover:bg-slate-50/50"
                  )}
                >
                  <h3
                    className={cn(
                      "text-xl font-bold mb-2 transition-colors",
                      activeSlide === index ? "text-navy" : "text-slate-400"
                    )}
                  >
                    {slide.title}
                  </h3>
                  <p
                    className={cn(
                      "text-slate-600 leading-relaxed transition-all duration-300",
                      activeSlide === index
                        ? "opacity-100 max-h-40"
                        : "opacity-0 max-h-0 hidden md:block md:opacity-100 md:max-h-40"
                    )}
                  >
                    {slide.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;