"use client";

import Link from "next/link";
import { FunctionComponent, useEffect, useRef } from "react";
import { Gradient } from "../gradient";

interface iNewsProps {
  title: string;
  slug: string;
}

const News: FunctionComponent<iNewsProps> = ({ title, slug }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gradientRef = useRef<Gradient | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      // Initialize gradient
      const gradient = new Gradient();
      // @ts-ignore
      gradient.initGradient(canvasRef.current, [
        "#facc15",
        "#ff7700",
        "#f43f5e",
        "#eea562",
      ]);
      gradientRef.current = gradient;

      // Create intersection observer
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // Component is visible, start animation
              gradient.play();
            } else {
              // Component is not visible, pause animation
              gradient.pause();
            }
          });
        },
        {
          threshold: 0.1, // Trigger when 10% of the component is visible
          rootMargin: "0px 0px -10% 0px", // Start animation slightly before component is fully visible
        }
      );

      // Start observing the canvas element
      observerRef.current.observe(canvasRef.current);
    }

    // Cleanup function
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);
  return (
    <Link
      href={`/news/${slug}`}
      className="w-full relative overflow-hidden flex justify-start py-3 font-bold text-white bg-brand mb-2 text-sm px-6"
    >
      <div className="max-w-screen-lg z-10 relative 2xl:max-w-screen-2xl mx-auto w-full">
        <span>{title}</span>
      </div>
      <canvas
        ref={canvasRef}
        width={3200}
        height={240}
        className="absolute w-full h-full scale-125 left-0 top-0 blur-md"
      />
    </Link>
  );
};

export default News;
