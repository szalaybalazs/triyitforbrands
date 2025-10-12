"use client";

import Image from "next/image";
import { FunctionComponent, useEffect, useRef, useState } from "react";
import { cn } from "./cn";

interface iSegmentsProps {}

const Segment: FunctionComponent<{
  title: string;
  subtitle: string;
  description: string;
  image: string;
}> = ({ title, subtitle, description, image }) => {
  return (
    <div className="flex flex-col gap-1 py-16 text-center items-center md:items-start md:text-left md:h-[85vh] justify-center">
      <Image
        src={image}
        alt={title}
        width={1000}
        height={1000}
        className="max-w-[calc(100vw_-_4rem)] sm:max-w-96 mx-auto md:hidden mb-12"
      />
      <span className="text-sm md:text-base text-amber-500 font-semibold">
        {subtitle}
      </span>
      <span className="text-2xl md:text-5xl 2xl:text-6xl md:mt-4 text-navy font-bold">
        {title}
      </span>
      <span className="text-md md:text-lg mt-2 lg:mt-6 max-w-120 mx-auto md:mx-0 text-navy font-medium">
        {description}
      </span>
      {/* <DemoButton /> */}
    </div>
  );
};

const segments = [
  {
    title: "Segment 1",
    subtitle: "Segment 1",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem, provident officia blanditiis deleniti ratione a nulla aspernatur? Ad repudiandae repellendus libero ipsam, delectus magni?",
    image: "https://placehold.co/420x360/9333EA/FFFFFF?text=Segment+1",
  },
  {
    title: "Segment 2",
    subtitle: "Segment 2",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem, provident officia blanditiis deleniti ratione a nulla aspernatur? Ad repudiandae repellendus libero ipsam, delectus magni?",
    image: "https://placehold.co/420x360/9333EA/FFFFFF?text=Segment+2",
  },
  {
    title: "Segment 3",
    subtitle: "Segment 3",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem, provident officia blanditiis deleniti ratione a nulla aspernatur? Ad repudiandae repellendus libero ipsam, delectus magni?",
    image: "https://placehold.co/420x360/9333EA/FFFFFF?text=Segment+3",
  },
  {
    title: "Segment 4",
    subtitle: "Segment 4",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem, provident officia blanditiis deleniti ratione a nulla aspernatur? Ad repudiandae repellendus libero ipsam, delectus magni?",
    image: "https://placehold.co/420x360/9333EA/FFFFFF?text=Segment+4",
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
        <div className="flex flex-col gap-2 col-span-2">
          {segments.map((segment, index) => (
            <div
              key={segment.title}
              // @ts-ignore
              ref={(el) => (segmentRefs.current[index] = el)}
            >
              <Segment {...segment} />
            </div>
          ))}
        </div>
        <div className="sticky col-span-3 top-12 h-fit hidden md:flex md:h-[85vh] items-center justify-center">
          {segments.map((segment, index) => (
            <Image
              key={segment.title}
              src={segment.image}
              alt="segments"
              className={cn(
                "absolute pointer-events-none transition-all h-full w-full",
                index <= currentSegment ? "opacity-100" : "opacity-0"
              )}
              width={1000}
              height={1000}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Segments;
