"use client";

import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  StarSolid,
} from "@mynaui/icons-react";
import Image from "next/image";
import Link from "next/link";
import { FunctionComponent, useEffect, useRef, useState } from "react";

import { SERVICES } from "./Services";

const serviceNames = {
  SAMPLE_SMART: "Sample Smart",
  HOME_HUB: "Home Hub",
  BRAND_TRACKER_360: "Brand Tracker 360",
  VALIDATE_NOW: "Validate Now",
};
const testimonials = [
  {
    name: "Fiona McDougal",
    title: "Insight Manager",
    brand: "St Pierre",
    color: "#E97224",
    content:
      "Validate Now has far exceeded our expectations! Without giving much notice at all we are able to very quickly get our latest project live in field. The following afternoon we had data insights from literally thousands of targeted respondents - enabling us to confidently move forward to the next stage of our concept exploration - at pace!",
    image: "/assets/testimonials/stpierre/fiona.jpg", // If available, else update with real image
    logo: "/assets/testimonials/logos/stpierre.png",
    link: "/testimonials/validate-now-stpierre",
    service: "VALIDATE_NOW",
  },
  {
    name: "Pei-Yu Huang",
    title: "Senior Insights Manager",
    brand: "Lookfantastic",
    color: "#000000",
    content:
      "Working with Triyit has been a game-changer for formulating our brand strategy. Their proactive approach and dedication to providing tailored insights have been instrumental in helping us validate our market position and make data-driven decisions with confidence.",
    image: "/assets/testimonials/lookfantastic/peiyu.jpg", // If available, else update with real image
    logo: "/assets/testimonials/logos/lookfantastic.png", // If available, else update with real logo
    link: "/testimonials/brandtracker360-lookfantastic",
    service: "BRAND_TRACKER_360",
  },
  {
    name: "Indigo Clarke",
    title: "Brand and Creative Director",
    brand: "Cult Beauty",
    color: "#4F46E5",
    content:
      "We have been particularly impressed with their ability to turn data into actionable insights and their willingness to go the extra mile to support our specific needs, which have made them a truly valuable partner.",
    image: "/assets/testimonials/cultbeauty/indigo.jpg", // If available, else update with real image
    logo: "/assets/testimonials/logos/cultbeauty.png", // If available, else update with real logo
    link: "/testimonials/brandtracker360-cultbeauty",
    service: "BRAND_TRACKER_360",
  },
  {
    name: "Cat Harrison",
    title: "Head of Affiliates & Partnerships",
    brand: "Pooch and Mutt",
    color: "#2B3A38",
    content:
      "Working with Triyit on Sample Smart Performance Sampling has been a great test for us - the team at Triyit are so helpful and have worked with us to make sure the campaign is optimised to return new email opt-ins and support our digital growth strategy. The rich qualitative data has has also supported with retail pitches and planning.",
    image: "/assets/testimonials/poochandmutt/cat.jpg", // If available, else update with real image
    logo: "/assets/testimonials/logos/pooch.png",
    link: "/testimonials/samplesmart-poochandmutt",
    service: "SAMPLE_SMART",
  },
  {
    name: "Lydia Stubbins",
    title: "Group Marketing Director",
    brand: "Divine Chocolate",
    color: "#9C6736",
    content:
      "Performance sampling has been a game changer for Divine Chocolate. The insight from this activity alone justified the investment, let alone the commercial impact of the UGC, word of mouth and product sampling itself. It helped me create a water-tight sell-in deck to pitch to retailers and is amongst the best money I’ve ever spent!",
    image: "/assets/testimonials/divinechocolate/lydia.jpg", // If available, else update with real image
    logo: "/assets/testimonials/logos/divine.png",
    link: "/testimonials/samplesmart-divinechocolate",
    service: "SAMPLE_SMART",
  },
  {
    name: "Rhian McAteer",
    title: "Account Director",
    brand: "i2i Marketing",
    color: "#532F6D",
    content:
      "The campaign exceeded our expectations from an insight perspective, and we were particularly impressed by the high levels of UGC generated as a result. Beyond delivering strong results, the data uncovered new questions and opportunities, helping us refine our strategy further. The value for money was clear.",
    image: "/assets/testimonials/i2imarketing/rhian.jpg", // If available, else update with real image
    logo: "/assets/testimonials/logos/i2i.png",
    link: "/testimonials/samplesmart-i2imarketing",
    service: "SAMPLE_SMART",
  },
  {
    name: "Amelia Fever",
    title: "Brand Activation Manager",
    brand: "Bazooka Candy",
    color: "#E62E6B",
    content:
      "We chose sample smart because we were able to get our product out into 10,000 hands quickly, boosting our brand and new product awareness. We received an amazingly detailed report about how our product performed and what sort of consumers would be interested in purchasing. We have used this to build compelling sell-in stories and gain new listings",
    image: "/assets/testimonials/bazookacandy/amelia.jpg", // If available, else update with real image
    logo: "/assets/testimonials/logos/bazooka.png",
    link: "/testimonials/samplesmart-bazookacandy",
    service: "SAMPLE_SMART",
  },
];

const longList = [...testimonials, ...testimonials, ...testimonials];

// TODO: Add logos on the bottom
// TODO: test auto slide and pause/resume logic

interface iTestimonialsProps {}

const DURATION = 10_000;
const Testimonials: FunctionComponent<iTestimonialsProps> = () => {
  const [currentIndex, setCurrentIndex] = useState(3);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const computedCurrentIndex = testimonials.length + currentIndex;

  // Auto-rotation effect
  useEffect(() => {
    if (isPaused) return;

    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setCurrentIndex(
        (prevIndex) =>
          (testimonials.length + (prevIndex + 1)) % testimonials.length
      );
    }, DURATION);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isPaused]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const _handleSelect = (index: number) => {
    setCurrentIndex((testimonials.length + index) % testimonials.length);
  };
  const _handleClick = (direction: number) => {
    setCurrentIndex(
      (testimonials.length + (currentIndex + direction)) % testimonials.length
    );
  };

  // Touch event handlers for swipe functionality
  const _handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const _handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const _handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) _handleClick(1);
    if (isRightSwipe) _handleClick(-1);
  };

  const _handleMouseEnter = () => {
    setIsPaused(true);
  };

  const _handleMouseLeave = () => {
    setIsPaused(false);
  };
  return (
    <div className="max-w-screen-lg 2xl:max-w-screen-xl mt-6 md:mt-0 mx-auto px-6 pb-6 z-10 select-none">
      <h2 className="text-2xl md:text-3xl font-bold text-navy text-center">
        Testimonials
      </h2>
      <p className="text-navy font-medium mt-2 text-center">
        What our clients have to say
      </p>
      <div className="flex items-center mt-8">
        <button
          className="size-10 ml-auto hidden md:block"
          onClick={() => _handleClick(-1)}
        >
          <ArrowLeft />
        </button>
        <div
          ref={containerRef}
          className="flex gap-4 items-center relative justify-center h-128 max-w-140 mx-auto w-full"
          onTouchStart={_handleTouchStart}
          onTouchMove={_handleTouchMove}
          onTouchEnd={_handleTouchEnd}
          onMouseEnter={_handleMouseEnter}
          onMouseLeave={_handleMouseLeave}
        >
          {longList.map((testimonial, index) => {
            const offset = index - computedCurrentIndex;
            return (
              <div
                key={`${testimonial.brand}-${testimonial.link}-${index}`}
                className="absolute flex flex-col w-full h-full rounded-lg overflow-hidden bg-white shadow-xl transition-all duration-320"
                style={{
                  transform: `scale(${1 - Math.abs(offset) * 0.2}) translateX(${
                    offset * 20
                  }%) `,
                  zIndex: 20 - Math.abs(index - computedCurrentIndex),
                  opacity:
                    Math.abs(offset) < 1 ? 1 : Math.abs(offset) < 2 ? 0.8 : 0,
                  display: Math.abs(offset) > 4 ? "none" : undefined,
                  borderColor: testimonial.color,
                }}
              >
                <div
                  className="w-full h-1.5 bg-red-500"
                  style={{
                    backgroundColor: testimonial.color,
                  }}
                />
                <div className="flex flex-col flex-1 p-8 pb-0 md:pt-6">
                  <div className="flex flex-col items-center gap-4">
                    <Image
                      src={testimonial.logo + "?q"}
                      alt={testimonial.brand || ""}
                      width={120}
                      height={100}
                      objectFit="contain"
                      className="md:w-32 md:h-16 w-56 h-10 object-contain object-left"
                    />
                    <div className="flex items-center gap-2 text-amber-500">
                      <StarSolid className="size-8" />
                      <StarSolid className="size-8" />
                      <StarSolid className="size-8" />
                      <StarSolid className="size-8" />
                      <StarSolid className="size-8" />
                    </div>
                  </div>
                  <div className="flex-1 text-navy font-serif text-lg md:text-lg text-center mt-6 font-medium">
                    &quot;{testimonial.content}&quot;
                  </div>
                  <div className="flex items-center gap-2 w-full justify-center mb-6">
                    <span className="flex items-center gap-2 text-sm md:text-md font-semibold text-navy [&>svg]:size-8">
                      {SERVICES[testimonial.service as keyof typeof SERVICES]}
                      <span className="text-sm md:text-md font-semibold text-navy">
                        {
                          serviceNames[
                            testimonial.service as keyof typeof serviceNames
                          ]
                        }
                      </span>
                    </span>
                  </div>
                </div>
                <div className="gap-2 bg-gradient-to-r from-brand to-pink">
                  <div className="flex items-center gap-2 px-8 py-4">
                    {/* <div className="flex flex-col gap-2">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.brand || ""}
                        width={56}
                        height={56}
                        className="rounded-full size-6 md:size-10 flex-shrink-0"
                      />
                    </div> */}
                    <div className="flex flex-col">
                      <span className="text-sm md:text-md font-semibold text-white">
                        {testimonial.name}
                      </span>
                      <span className="text-xs text-white font-semibold">
                        {testimonial.title}
                      </span>
                    </div>
                    {testimonial.link && (
                      <Link
                        href={testimonial.link}
                        className="flex items-center font-medium gap-2 ml-auto group text-sm text-white border border-transparent md:hover:bg-brand md:active:bg-slate-100 md:hover:border-slate-100/40 transition-all duration-300 rounded-full pl-4 pr-3 py-2"
                      >
                        Read More
                        <ChevronRight className="size-4 stroke-[2.5px] group-hover:translate-x-0.5 transition-all duration-300" />
                      </Link>
                    )}
                  </div>
                  {offset === 0 && (
                    <div
                      style={{
                        animationDuration: `${DURATION}ms`,
                        animationPlayState: isPaused ? "paused" : "running",
                      }}
                      className="w-full forwards h-1 bg-navy/10 flex-shrink-0 animate-progress-bar"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <button
          className="size-10 mr-auto hidden md:block"
          onClick={() => _handleClick(1)}
        >
          <ArrowRight />
        </button>
      </div>
      {/* 
      <div
        className="flex items-center justify-center mt-8 transition-all"
        style={{
          transform: `translateX(calc(50% - ${currentIndex * 128}px))`, // 128px accounts for logo width (80px) + gap (48px)
        }}
      >
        {longList.map((testimonial, index) => (
          <Image
            key={index}
            src={testimonial.logo}
            alt={testimonial.brand || ""}
            width={128}
            height={80}
            className={`cursor-pointer transition-all duration-300 ${
              index % testimonials.length === currentIndex
                ? "scale-110"
                : "opacity-50 saturate-0"
            }`}
            onClick={() => _handleSelect(index)}
          />
        ))}
      </div> */}
      <Link
        href="/testimonials"
        className="text-sm mx-auto flex items-center gap-1 group w-fit mt-8 text-navy/70 text-center font-semibold"
      >
        View All Testimonials{" "}
        <ChevronRight className="size-4 stroke-[2.5px] group-hover:translate-x-0.5 transition-all duration-300" />
      </Link>
    </div>
  );
};

export default Testimonials;
