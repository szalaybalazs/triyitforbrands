"use client";

import Image from "next/image";
import { type FunctionComponent, useCallback, useEffect, useRef } from "react";
import { cn } from "@/app/cn";

export type FloaterImage = {
  asset: string;
  offset: string;
  duration: number;
  delay: number;
  isBehind?: boolean;
  scale?: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  className?: string;
};

interface iFloatingImageProps {
  floaterImages: FloaterImage[];
  floaterScale?: number;
  mainImage: string;
  imageClassName?: string;
  floaterClassName?: string;
}

const FloatingImage: FunctionComponent<iFloatingImageProps> = ({
  floaterImages,
  floaterScale,
  mainImage,
  imageClassName,
  floaterClassName,
}) => {
  const floaterRefs = useRef<HTMLDivElement[]>([]);

  const _handleMouseMove = useCallback((e: MouseEvent) => {
    const x = e.clientX;
    const y = e.clientY;

    // distance from center of the screen
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const distanceX = x - centerX;
    const distanceY = y - centerY;
    floaterRefs.current.forEach((floater, index) => {
      if (!floater) return;
      floater.style.setProperty(
        "--offset-x",
        `${((distanceX / 120) * (index + 2)) / 2}px`,
      );
      floater.style.setProperty(
        "--offset-y",
        `${((distanceY / 120) * (index + 2)) / 2}px`,
      );
    });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", _handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", _handleMouseMove);
    };
  }, [_handleMouseMove]);

  return (
    <div className="w-fit mx-auto h-full object-cover flex items-center justify-center relative">
      <Image
        src={mainImage}
        alt="hero"
        width={1000}
        height={1000}
        className={cn(
          "aspect-square object-contain w-full max-w-96 relative z-10",
          imageClassName,
        )}
      />
      {floaterImages.map((floater, index) => (
        <div
          ref={(el) => {
            if (el) {
              floaterRefs.current[index] = el;
            }
          }}
          key={index}
          style={{
            ["--distance" as string]: floater.offset,
            animationDelay: `-${floater.delay * floater.duration}s`,
            animationDuration: `${floater.duration}s`,
            animationPlayState: "paused",
            zIndex: floater.isBehind ? 0 : 20,
            top: floater.top,
            left: floater.left,
            right: floater.right,
            bottom: floater.bottom,
            transform: `translate(var(--offset-x, 0), var(--offset-y, 0))`,
          }}
          className={cn(
            "absolute h-32 transition-transform duration-100 ease-out",
            !floater.top &&
              !floater.bottom &&
              !floater.left &&
              !floater.right &&
              "hero-floating",
            floater.className,
          )}
        >
          <Image
            src={floater.asset}
            alt="hero"
            height={128}
            width={0}
            className={cn("h-12 w-auto", floaterClassName)}
            unoptimized
            style={{ scale: (floaterScale ?? 1.2) * (floater.scale ?? 1) }}
          />
        </div>
      ))}
    </div>
  );
};

export default FloatingImage;
