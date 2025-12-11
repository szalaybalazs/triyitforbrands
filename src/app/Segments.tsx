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
            <div
              className={cn(
                "absolute inset-0 transition-all duration-700 ease-in-out flex items-center justify-center",
                currentSegment === 0
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95 pointer-events-none",
              )}
            >
              <div className="relative w-3/4 h-3/4">
                <Image
                  src="/assets/segments/WomanWaving.png"
                  alt="Target Audience"
                  fill
                  className="object-contain"
                />
                {/* 100% Match Badge */}
                <div
                  className={cn(
                    "absolute top-[20%] right-[0%] bg-white shadow-xl rounded-full px-4 py-2 flex items-center gap-2 transition-all duration-500",
                    currentSegment === 0
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-10 pointer-events-none",
                  )}
                >
                  <div className="bg-emerald-500 rounded-full p-1">
                    <Check className="size-4 text-white stroke-3" />
                  </div>
                  <span className="font-bold text-navy text-sm">
                    100% Match
                  </span>
                </div>

                {/* Demographic Checklist */}
                <ul
                  className={cn(
                    "absolute top-1/2 right-0 -translate-y-1/2 flex flex-col gap-2 text-base font-semibold text-slate-700 p-4 bg-white rounded-lg shadow-xl transition-all duration-500",
                    currentSegment === 0
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-10 pointer-events-none",
                  )}
                >
                  {[
                    "Female",
                    "Affluent ABC1",
                    "Boots shopper",
                    "Sensitive Skin",
                    "High beauty spend",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <div className="bg-emerald-100 rounded-full p-0.5">
                        <Check className="size-4 text-emerald-600 stroke-3" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <svg
              className={cn(
                "absolute inset-0 w-full h-full z-0 pointer-events-none transition-opacity duration-1000",
                currentSegment === 1 ? "opacity-100" : "opacity-0",
              )}
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid meet"
            >
              <title>Arrows</title>
              <defs>
                <marker
                  id="arrow"
                  markerWidth="10"
                  markerHeight="7"
                  refX="8"
                  refY="2.8"
                  orient="auto"
                >
                  <polygon points="0 2.8, 8 0, 8 5.6" fill="#374151" />
                </marker>
              </defs>

              <path
                d="M 59 26 A 26 26 0 0 1 74 41"
                fill="none"
                stroke="#374151"
                strokeWidth=".5"
                markerStart="url(#arrow)"
                orient="auto-start-reverse"
              />

              <path
                d="M 41 74 A 26 26 0 0 1 26 59"
                fill="none"
                stroke="#374151"
                strokeWidth=".5"
                markerStart="url(#arrow)"
              />
            </svg>
            {/* top left image */}
            <div
              className={cn(
                "absolute z-10 transition-all duration-700 ease-out",
                currentSegment === 1
                  ? "top-[35%] left-[35%] opacity-100 -translate-x-1/2 -translate-y-1/2 scale-100"
                  : "top-[25%] left-[15%] opacity-0 -translate-x-1/2 -translate-y-1/2 scale-90",
              )}
            >
              <Image
                src="/assets/segments/BeautyProductHand_2.png"
                alt="Product Experience"
                width={180}
                height={180}
                className="drop-shadow-xl"
              />
            </div>

            {/* centre image */}
            <div
              className={cn(
                "absolute z-30 transition-all duration-1000 ease-in-out",
                "top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2",
                currentSegment === 0 && "opacity-0 scale-50",
                currentSegment === 1 && "opacity-100 scale-100",
                currentSegment === 2 && "opacity-100 scale-90",
              )}
            >
              <Image
                src="/assets/segments/Woman_Circle.png"
                alt="Profile"
                width={250}
                height={250}
                className="rounded-full"
              />
            </div>

            {/* bottom right image */}
            <div
              className={cn(
                "absolute z-10 transition-all duration-700 delay-200 ease-out",
                currentSegment === 1
                  ? "top-[65%] left-[65%] opacity-100 -translate-x-1/2 -translate-y-1/2 scale-100"
                  : "top-[75%] left-[85%] opacity-0 -translate-x-1/2 -translate-y-1/2 scale-90",
              )}
            >
              <Image
                src="/assets/segments/SurveyHand_3.png"
                alt="Digital Engagement"
                width={180}
                height={180}
                className="drop-shadow-xl"
              />
            </div>
            <div
              className={cn(
                "absolute inset-0 top-0 flex items-center justify-center transition-all duration-700 ease-in-out",
                currentSegment === 2
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20 pointer-events-none",
              )}
            >
              <div className="grid grid-cols-2 gap-12 w-full mx-auto">
                {[
                  "/assets/segments/BuyNow.png",
                  "/assets/segments/ProductData.png",
                  "/assets/segments/Reviews.png",
                  "/assets/segments/SocialPost.png",
                ].map((src, i) => (
                  <div
                    key={src}
                    className={cn(
                      "relative aspect-video rounded-xl overflow-hidden transform hover:scale-105 transition-transform",
                      // i % 2 === 0 ? "justify-self-end" : "justify-self-start",
                    )}
                    style={{ transitionDelay: `${i * 100}ms` }}
                  >
                    <Image
                      src={src}
                      alt="Result"
                      fill
                      className={cn(
                        "object-contain",
                        i === 0 && "object-right-bottom",
                        i === 1 && "object-left-bottom",
                        i === 2 && "object-right-top",
                        i === 3 && "object-left-top",
                      )}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Segments;
