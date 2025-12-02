"use client";

import { ArrowLeft, ArrowRight } from "@mynaui/icons-react";
import {
  FunctionComponent,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "../cn";

interface ScrollerProps {
  children: ReactNode;
  className?: string;
  scrollContainerClassName?: string;
  leftNavClassName?: string;
  rightNavClassName?: string;
  getScrollAmount?: (container: HTMLDivElement) => number;
}

const defaultScrollAmount = (container: HTMLDivElement) => {
  const firstChild = container.firstElementChild as HTMLElement | null;
  if (firstChild) {
    const firstNestedChild = firstChild.firstElementChild as HTMLElement | null;
    if (firstNestedChild?.clientWidth) {
      return firstNestedChild.clientWidth;
    }
    if (firstChild.clientWidth) {
      return firstChild.clientWidth;
    }
  }
  return container.clientWidth;
};

const Scroller: FunctionComponent<ScrollerProps> = ({
  children,
  className,
  scrollContainerClassName,
  leftNavClassName,
  rightNavClassName,
  getScrollAmount,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [arrows, setArrows] = useState({ left: false, right: false });

  const updateArrows = useCallback(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }
    setArrows({
      left: container.scrollLeft > 0,
      right:
        container.scrollLeft <
        container.scrollWidth - container.clientWidth - 1,
    });
  }, []);

  const handleClick = useCallback(
    (direction: -1 | 1) => {
      const container = containerRef.current;
      if (!container) {
        return;
      }
      const amount =
        getScrollAmount?.(container) ?? defaultScrollAmount(container);
      container.scrollBy({
        left: amount * direction,
        behavior: "smooth",
      });
    },
    [getScrollAmount],
  );

  useEffect(() => {
    updateArrows();
  }, [children, updateArrows]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }
    updateArrows();
    container.addEventListener("scroll", updateArrows, { passive: true });
    return () => {
      container.removeEventListener("scroll", updateArrows);
    };
  }, [updateArrows]);

  return (
    <div className={cn("relative", className)}>
      <div
        className={cn(
          "absolute flex items-center justify-start pl-6 left-0 top-0 bottom-0 z-10 pointer-events-none min-w-32 2xl:w-[calc((100vw_-_var(--breakpoint-xl))_/_2)] lg:w-[calc((100vw_-_var(--breakpoint-lg))_/_2)]",
          leftNavClassName,
          "bg-gradient-to-r from-white to-transparent",
        )}
      >
        <button
          onClick={() => handleClick(-1)}
          className={cn(
            "size-10 z-12 shadow-lg hover:scale-95 bg-white/80 hover:bg-white transition-all duration-300 active:scale-90 flex items-center justify-center md:border-slate-200/20 rounded-full pointer-events-auto",
            !arrows.left && "opacity-0 pointer-events-none",
          )}
        >
          <ArrowLeft className="size-5 stroke-2 text-navy" />
        </button>
      </div>
      <div
        className={cn(
          "absolute flex items-center justify-end pr-6 right-0 top-0 bottom-0 z-10 pointer-events-none min-w-32 2xl:w-[calc((100vw_-_var(--breakpoint-xl))_/_2)] lg:w-[calc((100vw_-_var(--breakpoint-lg))_/_2)]",
          rightNavClassName,
          "bg-gradient-to-l from-white to-transparent",
        )}
      >
        <button
          onClick={() => handleClick(1)}
          className={cn(
            "size-10 z-12 shadow-lg hover:scale-95 bg-white/80 hover:bg-white transition-all duration-300 active:scale-90 flex items-center justify-center md:border-slate-200/20 rounded-full pointer-events-auto",
            !arrows.right && "opacity-0 pointer-events-none",
          )}
        >
          <ArrowRight className="size-5 stroke-2 text-navy" />
        </button>
      </div>
      <div
        ref={containerRef}
        className={cn(
          "overflow-x-auto no-scrollbar relative",
          scrollContainerClassName,
        )}
      >
        <div className="flex items-center gap-4 pb-12 pt-8 scroll-smooth 2xl:px-[calc((100vw_-_var(--breakpoint-xl))_/_2)] lg:px-[calc((100vw_-_var(--breakpoint-lg))_/_2)] px-6 overflow-hidden w-fit">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Scroller;
