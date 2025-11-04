"use client";

import Image from "next/image";
import { FunctionComponent, useRef } from "react";

interface iHeroImageProps {}

const floaters = [
  {
    asset: "/assets/spinner/avatar1.png",
    offset: "120px",
    duration: 97,
    delay: 0.1,
    scale: 1,
  },
  {
    asset: "/assets/spinner/avatar2.png",
    offset: "120px",
    duration: 97,
    delay: 0.4,
    scale: 1.1,
  },
  {
    asset: "/assets/spinner/brand3.png",
    offset: "120px",
    duration: 97,
    delay: 0.7,
    scale: 1.1,
  },
  {
    asset: "/assets/spinner/avatar3.png",
    offset: "200px",
    duration: 87,
    delay: 0.5,
    scale: 0.7,
  },
  {
    asset: "/assets/spinner/avatar4.png",
    offset: "200px",
    duration: 87,
    delay: 0.7,
    scale: 0.8,
  },
  {
    asset: "/assets/spinner/brand4.png",
    offset: "200px",
    duration: 87,
    delay: 0.2,
    scale: 0.4,
  },
  {
    asset: "/assets/spinner/avatar6.png",
    offset: "280px",
    duration: 75,
    delay: 0.1,
    scale: 0.5,
  },
  {
    asset: "/assets/spinner/avatar7.png",
    offset: "280px",
    duration: 75,
    delay: 0.46,
    scale: 0.6,
  },
  {
    asset: "/assets/spinner/brand5.png",
    offset: "280px",
    duration: 75,
    delay: 0.61,
    scale: 0.74,
  },
  {
    asset: "/assets/spinner/brand2.png",
    offset: "200px",
    duration: 87,
    delay: 0.9,
    scale: 0.7,
  },
  {
    asset: "/assets/spinner/avatar9.png",
    offset: "200px",
    duration: 87,
    delay: 0.2,
    scale: 0.8,
  },
  {
    asset: "/assets/spinner/avatar10.png",
    offset: "280px",
    duration: 75,
    delay: 0.31,
    scale: 0.87,
  },
  {
    asset: "/assets/spinner/brand1.png",
    offset: "280px",
    duration: 75,
    delay: 0.75,
    scale: 0.8,
  },
];

export const Spinner: FunctionComponent<iHeroImageProps> = () => {
  const floaterRefs = useRef<HTMLDivElement[]>([]);

  return (
    <div className="w-full h-full object-cover flex items-center justify-center scale-90">
      <Image
        src="/assets/spinner/logo.png"
        alt="hero"
        width={1000}
        height={1000}
        className="aspect-square object-cover size-24 rounded-full"
      />
      <div
        className="absolute rounded-full border border-slate-200"
        style={{
          width: 240,
          height: 240,
        }}
      />
      <div
        className="absolute rounded-full border border-slate-200"
        style={{
          width: 400,
          height: 400,
        }}
      />
      <div
        className="absolute rounded-full border border-slate-200"
        style={{
          width: 560,
          height: 560,
        }}
      />
      {floaters.map((floater, index) => (
        <div
          ref={(el: any) => (floaterRefs.current[index] = el)}
          key={index}
          style={{
            ["--distance" as string]: floater.offset,
            animationDelay: `-${floater.delay * floater.duration}s`,
            animationDuration: `${floater.duration}s`,
          }}
          className="aspect-square object-contain size-16 absolute hero-floating"
        >
          <Image
            src={floater.asset}
            alt="hero"
            width={1000}
            height={1000}
            style={{ scale: floater.scale + 0.2 }}
            className="object-contain rounded-full border-[6px] border-white bg-white"
          />
        </div>
      ))}
    </div>
  );
};
