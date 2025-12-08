"use client";

import Image from "next/image";
import { type FunctionComponent, useEffect, useRef } from "react";

export type FloaterImage = {
  asset: string;
  offset: string;
  duration: number;
  delay: number;
  isBehind?: boolean;
};

interface iFloatingImageProps {
  floaterImages: FloaterImage[];
  floaterScale?: number;
  mainImage: string;
}

const FloatingImage: FunctionComponent<iFloatingImageProps> = ({
  floaterImages,
  floaterScale,
  mainImage,
}) => {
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

  console.log({ floaterScale });

  return (
    <div className="w-full h-full object-cover flex items-center justify-center">
      <Image
        src={mainImage}
        alt="hero"
        width={1000}
        height={1000}
        className="aspect-square object-cover size-96"
      />
      {floaterImages.map((floater, index) => (
        <div
          ref={(el: any) => (floaterRefs.current[index] = el)}
          key={index}
          style={{
            ["--distance" as string]: floater.offset,
            animationDelay: `-${floater.delay * floater.duration}s`,
            animationDuration: `${floater.duration}s`,
            animationPlayState: "paused",
            zIndex: floater.isBehind ? -1 : 1,
          }}
          className="absolute hero-floating h-32"
        >
          <Image
            src={floater.asset}
            alt="hero"
            height={128}
            width={0}
            className="h-12 w-auto"
            unoptimized
            style={{ scale: floaterScale ?? 1.2 }}
          />
        </div>
      ))}
    </div>
  );
};

export default FloatingImage;
