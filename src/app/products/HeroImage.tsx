"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Bubble from "./Bubbles";

export const HeroImage = () => {
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    setWidth(ref.current?.clientWidth || 0);
    setHeight(ref.current?.clientHeight || 0);

    const _handleResize = () => {
      setWidth(ref.current?.clientWidth || 0);
      setHeight(ref.current?.clientHeight || 0);
    };

    window.addEventListener("resize", _handleResize);

    return () => {
      window.removeEventListener("resize", _handleResize);
    };
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center" ref={ref}>
      <Bubble
        width={Math.min(width, height)}
        height={Math.min(width, height)}
      />
    </div>
  );
};
