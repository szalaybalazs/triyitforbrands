"use client";

import Image from "next/image";
import { FunctionComponent, useEffect, useRef } from "react";

interface iHeroImageProps {}

const floaters = [
  {
    asset: "/assets/hero/float-1.png",
    offset: "160px",
    duration: 87,
    delay: 0.1,
  },
  {
    asset: "/assets/hero/float-2.png",
    offset: "200px",
    duration: 78,
    delay: 0.32,
  },
  {
    asset: "/assets/hero/float-3.png",
    offset: "220px",
    duration: 92,
    delay: 0.8,
  },
  {
    asset: "/assets/hero/float-4.png",
    offset: "210px",
    duration: 84,
    delay: 0.6,
  },
];

const HeroImage: FunctionComponent<iHeroImageProps> = () => {
  const floaterRefs = useRef<HTMLDivElement[]>([]);

  const _handleMouseMove = (e: MouseEvent) => {
    const x = e.clientX;
    const y = e.clientY;

    // distance from center of the screen
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const distanceX = x - centerX;
    const distanceY = y - centerY;
    floaterRefs.current.forEach((floater, index) => {
      floater.style.setProperty(
        "--offset-x",
        `${((distanceX / 120) * (index + 2)) / 2}px`,
      );
      floater.style.setProperty(
        "--offset-y",
        `${((distanceY / 120) * (index + 2)) / 2}px`,
      );
    });
  };

  useEffect(() => {
    window.addEventListener("mousemove", _handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", _handleMouseMove);
    };
  }, []);

  return (
    <div className="w-full h-full object-cover flex items-center justify-center">
      <Image
        src="/assets/hero/center.png"
        alt="hero"
        width={1000}
        height={1000}
        className="aspect-square object-cover size-96"
      />
      {floaters.map((floater, index) => (
        <div
          ref={(el: any) => (floaterRefs.current[index] = el)}
          key={index}
          style={{
            ["--distance" as string]: floater.offset,
            animationDelay: `-${floater.delay * floater.duration}s`,
            animationDuration: `${floater.duration}s`,
            animationPlayState: "paused",
          }}
          className="aspect-square object-contain size-32 absolute hero-floating"
        >
          <Image
            src={floater.asset}
            alt="hero"
            width={1000}
            height={1000}
            style={{ scale: 1.2 }}
          />
        </div>
      ))}
    </div>
  );
};

export default HeroImage;
