"use client";

import Image from "next/image";
import { FunctionComponent, PropsWithChildren, useRef } from "react";

interface iBentoProps {}

const Bento: FunctionComponent<iBentoProps> = () => {
  return (
    <div className="px-6">
      <div className="flex flex-col items-center mt-16 pb-6 max-w-screen-lg 2xl:max-w-screen-xl mx-auto">
        <Image
          src="/assets/logo.png"
          alt="bento"
          width={120}
          height={120}
          className="w-32 mb-8 object-cover"
        />
        <h2 className="text-2xl md:text-3xl font-bold text-navy text-center">
          What makes Triyit different?
        </h2>
        <p className="text-navy font-medium mt-2 text-center">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
          quos.
        </p>
        <div className="w-full flex flex-col sm:grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
          <div className="flex sm:col-span-2">
            <Tile></Tile>
          </div>
          <div className="flex sm:row-span-2">
            <Tile></Tile>
          </div>
          <div className="flex">
            <Tile></Tile>
          </div>
          <div className="flex">
            <Tile></Tile>
          </div>
        </div>
      </div>
    </div>
  );
};

interface iTileProps extends PropsWithChildren {}
const Tile: FunctionComponent<iTileProps> = () => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const _handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const element = wrapperRef.current!;
    const rect = element.getBoundingClientRect();

    // Calculate relative position of cursor within element
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert to percentage (-50 to 50)
    const xPercent = (x / rect.width - 0.5) * 100;
    const yPercent = (y / rect.height - 0.5) * 100;

    // Apply tilt transform
    element.style.transform = `perspective(1000px) rotateX(${
      -yPercent / 25
    }deg) rotateY(${xPercent / 25}deg)`;

    // Update gradient position to opposite of cursor
    const gradientX = x;
    const gradientY = y;

    overlayRef.current!.style.background = `radial-gradient(circle at ${gradientX}px ${gradientY}px, white 0%, transparent 50%)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const element = wrapperRef.current!;
    element.style.transform = "none";
    overlayRef.current!.style.background = "transparent";
  };

  return (
    <div
      className="w-full h-full relative"
      onMouseMove={_handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={wrapperRef}
        className="relative flex h-full w-full min-h-80 border border-slate-200/30 shadow-xl/2 flex-col rounded-lg bg-slate-100 p-1"
      >
        <div ref={overlayRef} className="absolute inset-0 z-10 opacity-25" />
      </div>
    </div>
  );
};

export default Bento;
