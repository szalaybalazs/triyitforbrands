"use client";

import { useEffect, useRef } from "react";
import { Gradient } from "../gradient";

export const useGradient = (
  colors: string[] = ["#1f1a3d", "#2e1065", "#172554", "#1e1b4b"],
) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gradientRef = useRef<Gradient | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      // Initialize gradient
      const gradient = new Gradient();
      // @ts-ignore
      gradient.initGradient(canvasRef.current, colors);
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
        },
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

  return canvasRef;
};
