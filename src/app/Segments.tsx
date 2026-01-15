"use client";

import { Check } from "@mynaui/icons-react";
import Image from "next/image";
import {
  type FunctionComponent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "./cn";

type iSegmentsProps = {};

const Segment: FunctionComponent<{
  title: string;
  subtitle: string;
  description: string | ReactNode;
  image?: string;
}> = ({ title, subtitle, description, image }) => {
  return (
    <div className="flex flex-col gap-1 py-16 text-center items-center md:items-start md:text-left md:h-[85vh] justify-center">
      {image && (
        <Image
          src={image}
          alt={title}
          width={1000}
          height={1000}
          className="max-w-[calc(100vw_-_4rem)] sm:max-w-96 mx-auto md:hidden mb-12"
        />
      )}
      <span className="text-sm md:text-base text-amber-500 font-semibold">
        {subtitle}
      </span>
      <span className="text-2xl md:text-5xl 2xl:text-6xl md:mt-4 text-navy font-bold">
        {title}
      </span>
      <div className="text-md md:text-lg mt-2 lg:mt-6 max-w-120 mx-auto md:mx-0 text-navy font-medium">
        {description}
      </div>
    </div>
  );
};

const segments = [
  {
    title: "Define and reach your perfect audience",
    subtitle: "Step 1",
    description:
      "Tap into our community of 1,000,000+ verified UK consumers, each with rich personal profiles. Target with precision, discover who truly matters to your brand, and unlock deep actionable insights.",
    image: "/assets/segments/WomanWaving.png",
  },
  {
    title: "Select how you want to engage your audience ",
    subtitle: "Step 2",
    description:
      "With Triyit’s Consumer Engagement Platform, you decide how to connect. Whether you’re delivering real product experiences that place your samples directly into thousands of homes, or starting digital conversations that uncover what your consumers truly think, Triyit makes it effortless. Every interaction is powered by our in house technology, built to help brands create authentic, measurable engagement at scale.",
  },
  {
    title: "Select your campaign objectives",
    subtitle: "Step 3",
    description:
      "Your real time data hub is designed for one thing, results. The Triyit Portal transforms complex data into clear, actionable insights, helping you make faster, smarter decisions. ",
  },
];

const Segments: FunctionComponent<iSegmentsProps> = () => {
  const [currentSegment, setCurrentSegment] = useState(0);
  const segmentRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const center = window.innerHeight / 2;

      let closestSegment = 0;
      let minDistance = Infinity;

      segmentRefs.current.forEach((ref, index) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          const distance = Math.abs(rect.top + rect.height / 2 - center);

          if (distance < minDistance) {
            minDistance = distance;
            closestSegment = index;
          }
        }
      });

      setCurrentSegment(closestSegment);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="">
      <div className="grid md:grid-cols-5 mx-auto gap-4 mt-24 pl-6 2xl:pl-[calc((100vw_-_var(--breakpoint-xl))_/_2)] lg:pl-[calc((100vw_-_var(--breakpoint-lg))_/_2)]">
        <div className="flex flex-col gap-2 col-span-2 relative z-10">
          {segments.map((segment, index) => (
            <div
              key={segment.title}
              // @ts-expect-error
              // biome-ignore lint/suspicious/noAssignInExpressions: <explanation>
              ref={(el) => (segmentRefs.current[index] = el)}
            >
              <Segment {...segment} />
            </div>
          ))}
        </div>
        <div className="sticky col-span-3 top-12 h-fit hidden md:flex md:h-[85vh] items-center justify-center overflow-hidden">
          <div className="relative w-full h-full max-w-2xl max-h-[800px]">
            {/* Step 1: Target Audience */}
            <div
              className={cn(
                "absolute inset-0 transition-all duration-700 ease-in-out flex items-center justify-center",
                currentSegment === 0
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95 pointer-events-none",
              )}
            >
              <div className="relative w-[80%] h-[80%] flex items-center justify-center">
                <Image
                  src="/assets/segments/WomanWaving.png"
                  alt="Target Audience"
                  fill
                  className="object-contain z-10"
                />

                {/* Overlays */}
                <div className="absolute top-1/2 left-1/2 translate-x-[120px] -translate-y-[160px] z-20 flex flex-col gap-4">
                  <div
                    className={cn(
                      "flex flex-col items-start gap-3 transition-all duration-500 delay-100",
                      currentSegment === 0
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-10",
                    )}
                  >
                    {/* Joanna Card */}
                    <div className="bg-white shadow-md rounded-4xl py-4 px-8 flex flex-col gap-[-1] min-w-[200px]">
                      <div className="flex items-center gap-2">
                        <span className="text-[#53DEAB] font-bold text-3xl">
                          100%
                        </span>
                        <span className="text-navy">•</span>
                        <span className="text-navy italic text-lg">Match</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600 font-medium">
                        <span className="text-bold text-navy">Joanna</span>
                        <span className="text-lg">
                          {/** biome-ignore lint/performance/noImgElement: <explanation> */}
                          <img
                            src="https://www.svgrepo.com/show/401788/flag-for-united-kingdom.svg"
                            alt={"United Kingdom"}
                            width={100}
                            height={100}
                            className="size-4 rounded-full object-cover"
                          />
                        </span>
                        <span>London</span>
                      </div>
                    </div>

                    {/* Pill List */}
                    <div className="flex flex-col gap-2 pl-12 items-start">
                      {[
                        "Healthy Diet",
                        "Cat owner",
                        "ABC1",
                        "Parent",
                        "Millennial",
                      ].map((item, i) => (
                        <div
                          key={item}
                          className={cn(
                            "bg-white/90 backdrop-blur-sm border border-slate-100 shadow-md rounded-full px-4 py-1.5 flex items-center gap-2 text-slate-700 font-medium text-sm transition-all duration-300",
                            currentSegment === 0
                              ? "opacity-100 translate-x-0"
                              : "opacity-0 -translate-x-10",
                          )}
                          style={{ transitionDelay: `${200 + i * 100}ms` }}
                        >
                          <div className="bg-[#4ED09F] rounded-full p-0.5">
                            <Check className="size-3 text-white stroke-3" />
                          </div>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 & 3: Central Woman Circle */}
            <div
              className={cn(
                "absolute z-30 transition-all duration-1000 ease-in-out rounded-full",
                "top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2",
                currentSegment === 0 && "opacity-0 scale-50 w-0 h-0",
                currentSegment === 1 &&
                  "opacity-100 scale-100 w-[280px] h-[280px]",
                currentSegment === 2 &&
                  "opacity-100 scale-90 w-[280px] h-[280px]",
              )}
            >
              <Image
                src="/assets/segments/Woman_Circle.png"
                alt="Profile"
                fill
                className="rounded-full object-cover"
              />
            </div>

            {/* Step 2: Floating Hands */}
            {/* Physical engagement: Top Left */}
            <div className="absolute top-1/2 left-1/2 -translate-x-[220px] -translate-y-[200px] z-20">
              <div
                className={cn(
                  "transition-all duration-700 ease-out origin-center delay-1000",
                  currentSegment === 1
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-90 delay-0",
                )}
              >
                <Image
                  src="/assets/segments/BeautyProductHand_2.png"
                  alt="Product Experience"
                  width={200}
                  height={200}
                  className="drop-shadow-2xl"
                />
              </div>
            </div>

            {/* Digital engagement: Bottom Right */}
            <div className="absolute top-1/2 left-1/2 translate-x-[20px] translate-y-[10px] z-20">
              <div
                className={cn(
                  "transition-all duration-700 delay-1000 ease-out origin-center",
                  currentSegment === 1
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-90 delay-0",
                )}
              >
                <Image
                  src="/assets/segments/SurveyHand_3.png"
                  alt="Digital Engagement"
                  width={200}
                  height={200}
                  className="drop-shadow-2xl"
                />
              </div>
            </div>

            {/* Step 3: Result Cards */}
            <div
              className={cn(
                "absolute inset-0 transition-all duration-700 ease-in-out",
                currentSegment === 2
                  ? "opacity-100 visible"
                  : "opacity-0 invisible pointer-events-none",
              )}
            >
              {/* Social Post (Top Left) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-[200px] -translate-y-[200px]">
                <div
                  className={cn(
                    "transition-all duration-700 delay-100",
                    currentSegment === 2
                      ? "translate-y-0 opacity-100"
                      : "translate-y-10 opacity-0",
                  )}
                >
                  <div className="p-2 w-[180px]">
                    <Image
                      src="/assets/segments/SocialPost.png"
                      alt="Social"
                      width={180}
                      height={180}
                      className="w-full rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* Reviews (Top Right) */}
              <div className="absolute top-1/2 left-1/2 translate-x-[40px] -translate-y-[150px] z-50">
                <div
                  className={cn(
                    "transition-all duration-700 delay-200",
                    currentSegment === 2
                      ? "translate-y-0 opacity-100"
                      : "translate-y-10 opacity-0",
                  )}
                >
                  <div className="p-3 rounded-xl w-[200px]">
                    <Image
                      src="/assets/segments/Reviews.png"
                      alt="Reviews"
                      width={200}
                      height={100}
                      className="w-full rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* Data (Bottom Left) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-[260px] translate-y-[25px]">
                <div
                  className={cn(
                    "transition-all duration-700 delay-300",
                    currentSegment === 2
                      ? "translate-y-0 opacity-100"
                      : "translate-y-10 opacity-0",
                  )}
                >
                  <div className="p-2 rounded-xl w-[220px]">
                    <Image
                      src="/assets/segments/ProductData.png"
                      alt="Data"
                      width={220}
                      height={140}
                      className="w-full rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* Buy Now (Bottom Right) */}
              <div className="absolute top-1/2 left-1/2 translate-x-[35px] translate-y-[40px]">
                <div
                  className={cn(
                    "transition-all duration-700 delay-400",
                    currentSegment === 2
                      ? "translate-y-0 opacity-100"
                      : "translate-y-10 opacity-0",
                  )}
                >
                  <div className="p-1 rounded-xl w-[200px] hover:scale-105 transition-transform cursor-pointer">
                    <Image
                      src="/assets/segments/BuyNow.png"
                      alt="Buy Now"
                      width={160}
                      height={60}
                      className="w-full rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Segments;
