"use client";

import { ArrowLeft, ArrowRight, ChevronRight } from "@mynaui/icons-react";
import Image from "next/image";
import Link from "next/link";
import { FunctionComponent, useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Pei Yu Huang",
    title: "Data Scientist",
    brand: "THG",
    color: "#000000",
    content:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi a accusantium officiis, quibusdam exercitationem consequatur maxime veniam amet iste voluptates facilis quas sit eaque.",
    image: "/assets/testimonials/thg/peiyu.jpg",
    logo: "/assets/testimonials/thg/logo.png",
    link: "/testimonials/brand-1",
  },
  {
    name: "John Doe",
    title: "CEO",
    brand: "Brand 2",
    color: "#4F46E5",
    content:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi a accusantium officiis, quibusdam exercitationem consequatur maxime veniam amet iste voluptates facilis quas sit eaque.",
    image: "https://placehold.co/200x200/4F46E5/FFFFFF?text=John+Doe",
    logo: "https://placehold.co/320x120/4F46E5/FFFFFF?text=LOGO",
    link: "/testimonials/brand-2",
  },
  {
    name: "John Doe",
    title: "CEO",
    brand: "Brand 3",
    color: "#4F46E5",
    content:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi a accusantium officiis, quibusdam exercitationem consequatur maxime veniam amet iste voluptates facilis quas sit eaque.",
    image: "https://placehold.co/200x200/4F46E5/FFFFFF?text=John+Doe",
    logo: "https://placehold.co/320x120/4F46E5/FFFFFF?text=LOGO",
    link: "/testimonials/brand-3",
  },
  {
    name: "John Doe",
    title: "CEO",
    brand: "Brand 4",
    color: "#4F46E5",
    content:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi a accusantium officiis, quibusdam exercitationem consequatur maxime veniam amet iste voluptates facilis quas sit eaque.",
    image: "https://placehold.co/200x200/4F46E5/FFFFFF?text=John+Doe",
    logo: "https://placehold.co/320x120/4F46E5/FFFFFF?text=LOGO",
    link: "/testimonials/brand-4",
  },
  {
    name: "John Doe",
    title: "CEO",
    brand: "Brand 5",
    color: "#4F46E5",
    content:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi a accusantium officiis, quibusdam exercitationem consequatur maxime veniam amet iste voluptates facilis quas sit eaque.",
    image: "https://placehold.co/200x200/4F46E5/FFFFFF?text=John+Doe",
    logo: "https://placehold.co/320x120/4F46E5/FFFFFF?text=LOGO",
    link: "/testimonials/brand-5",
  },
  {
    name: "John Doe",
    title: "CEO",
    brand: "Brand 6",
    color: "#4F46E5",
    content:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi a accusantium officiis, quibusdam exercitationem consequatur maxime veniam amet iste voluptates facilis quas sit eaque.",
    image: "https://placehold.co/200x200/4F46E5/FFFFFF?text=John+Doe",
    logo: "https://placehold.co/320x120/4F46E5/FFFFFF?text=LOGO",
    link: "/testimonials/brand-6",
  },
  {
    name: "John Doe",
    title: "CEO",
    brand: "Brand 7",
    color: "#4F46E5",
    content:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi a accusantium officiis, quibusdam exercitationem consequatur maxime veniam amet iste voluptates facilis quas sit eaque.",
    image: "https://placehold.co/200x200/4F46E5/FFFFFF?text=John+Doe",
    logo: "https://placehold.co/320x120/4F46E5/FFFFFF?text=LOGO",
    link: "/testimonials/brand-7",
  },
  {
    name: "John Doe",
    title: "CEO",
    color: "#4F46E5",
    content:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi a accusantium officiis, quibusdam exercitationem consequatur maxime veniam amet iste voluptates facilis quas sit eaque.",
    image: "https://placehold.co/200x200/4F46E5/FFFFFF?text=John+Doe",
    logo: "https://placehold.co/320x120/4F46E5/FFFFFF?text=LOGO",
    link: "/testimonials/brand-8",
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
    <div className="max-w-screen-lg 2xl:max-w-screen-xl mt-6 md:mt-0 mx-auto px-6 pb-6 z-10">
      <h2 className="text-2xl md:text-3xl font-black text-navy text-center">
        Testimonials
      </h2>
      <p className="text-navy font-medium mt-2 text-center">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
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
                <div className="flex flex-col flex-1 p-8 md:pt-12">
                  <Image
                    src={testimonial.logo}
                    alt={testimonial.brand || ""}
                    width={120}
                    height={100}
                    objectFit="contain"
                    className="md:w-32 md:h-16 w-20 h-10 object-contain"
                  />
                  <div className="flex-1 text-navy font-serif text-xl md:text-2xl mt-6 font-medium">
                    &quot;{testimonial.content}&quot;
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col gap-2">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.brand || ""}
                        width={56}
                        height={56}
                        className="rounded-full size-6 md:size-10 flex-shrink-0"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm md:text-md font-semibold text-navy">
                        {testimonial.name}
                      </span>
                      <span className="text-xs text-navy/50">
                        {testimonial.title}
                      </span>
                    </div>
                    {testimonial.link && (
                      <Link
                        href={testimonial.link}
                        className="flex items-center font-medium gap-2 ml-auto group text-sm text-brand border border-transparent md:hover:bg-slate-50 md:active:bg-slate-100 md:hover:border-slate-100/40 transition-all duration-300 rounded-full pl-4 pr-3 py-2"
                      >
                        Read More
                        <ChevronRight className="size-4 stroke-[2.5px] group-hover:translate-x-0.5 transition-all duration-300" />
                      </Link>
                    )}
                  </div>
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
