"use client";

import { cn } from "@/app/cn";
import { FC, FunctionComponent, useState } from "react";
import ReactSlider from "react-slider";

interface iPricingProps {}
const MARKS: Record<string, number> = {
  1000: 3_000,
  2000: 5_000,
  3000: 7_500,
  4000: 10_000,
  5000: 12_000,
  10000: 17_500,
  15000: 20_000,
  20000: 25_000,
  30000: 27_000,
  40000: 30_000,
  50000: 35_000,
} as const;

const MARK_LIST = Object.keys(MARKS).map(Number);
const MIN = Math.min(...Object.keys(MARKS).map(Number));
const MAX = Math.max(...Object.keys(MARKS).map(Number));

const getClosestMark = (value: number) => {
  return (
    MARK_LIST.reduce((closest, mark: any) => {
      return Math.abs(mark - value) < Math.abs(closest - value)
        ? mark
        : closest;
    }, MIN) || 0
  );
};
const getPrice = (value: number) => {
  console.log(value);
  return MARKS[getClosestMark(value).toString()] || 0;
};

const Pricing: FunctionComponent<iPricingProps> = () => {
  const [sampleSize, setSampleSize] = useState(10_000);
  return (
    <div className="relative max-w-screen-lg 2xl:max-w-screen-xl mx-auto px-6">
      <h2 className="text-2xl md:text-3xl font-bold text-navy text-center">
        Pricing
      </h2>
      <p className="text-navy font-medium mt-2 text-center">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
      </p>
      <div className="mt-8">
        <div className="mb-8 flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-navy/70 font-semibold">Sample Size</span>
            <span className="text-navy font-semibold text-4xl">
              {getClosestMark(sampleSize).toLocaleString()}
            </span>
          </div>
          <span className="text-navy font-semibold text-6xl">
            ${getPrice(sampleSize).toLocaleString()}
          </span>
        </div>
        <Slider
          min={MIN}
          max={MAX}
          value={sampleSize}
          onChange={setSampleSize}
        />
      </div>
    </div>
  );
};

export default Pricing;

interface iSliderProps {
  min: number;
  max: number;
  value: number;
  onChange: (val: number) => void;
}
const Slider: FC<iSliderProps> = ({ min, max, value, onChange }) => {
  // const wrapper = useRef<HTMLDivElement>(null);
  // const knob = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  // const _handleMouseMove = (e: any) => {
  //   if (!wrapper.current) return;
  //   const { left, width } = wrapper.current.getBoundingClientRect();
  //   const rel = Math.min(1, Math.max(0, (e.pageX - left - 45) / (width - 90)));
  // };

  const _handleChange = (rel: number | readonly number[]) => {
    if (Array.isArray(rel)) return;
    onChange(Number(rel));
  };

  const _handleStart = () => {
    setIsDragging(true);

    requestAnimationFrame(() => {
      window.addEventListener("mouseup", _handleEnd);
    });
  };

  const _handleEnd = () => {
    setIsDragging(false);
    // window.removeEventListener('mousemove', _handleMouseMove);
    window.removeEventListener("mouseup", _handleEnd);
    // onChange(getClosestMark(value));
  };

  // const width = useMemo(() => {
  //   const range = max - min;
  //   const offset = value - min;
  //   const relative = offset / range;

  //   return relative;
  // }, [value, min, max]);

  // const left = useMemo(() => {
  //   return `calc(${width * 100}% - 45px)`;
  // }, [width]);

  return (
    // @ts-ignore
    <ReactSlider
      value={value}
      className="relative h-10 flex-shrink-0 bg-red-500"
      onChange={_handleChange}
      onAfterChange={(val) => onChange(getClosestMark(val))}
      marks={MARK_LIST}
      min={min}
      max={max}
      renderMark={({ key, ...props }) => {
        return (
          <div
            {...props}
            key={key?.toString()}
            className={cn(
              "size-1.5 bg-slate-400/30 rounded-full top-1/2 -translate-y-1/2 translate-x-9",
              Number(key) < Number(value) ? "bg-white" : "bg-slate-400",
            )}
          >
            <div className="size-full bg-slate-400/30 rounded-full"></div>
          </div>
        );
      }}
      renderTrack={({ key }, state) => (
        <div
          key={key?.toString()}
          className="absolute inset-shadow-neutral-100 left-0 right-0 w-full h-3 bg-slate-100 shadow-md/2 rounded-full top-1/2 -translate-y-1/2"
        >
          <div
            style={{ width: `${(Number(state.value) / max) * 100}%` }}
            className="bar h-full bg-brand rounded-full"
          ></div>
        </div>
      )}
      // markClassName="size-2 bg-slate-400/30 rounded-full top-1/2 -translate-y-1/2 translate-x-9"
      renderThumb={({ key, ...props }, state) => (
        <div
          {...props}
          key={key?.toString() || "Thumb"}
          onMouseDown={_handleStart}
          className={cn(
            "w-20 h-7 bg-brand shadow-brand/20 group outline-none absolute rounded-full border-3 border-brand top-1/2 -translate-y-1/2 cursor-ew-resize",
            isDragging && "dragging",
          )}
        >
          <div
            key="inset"
            className="w-full h-full bg-radial from-slate-700/70 from-20% to-slate-700 rounded-full flex items-center justify-center gap-1.5"
          >
            <div className="w-[2px] h-4 bg-slate-300/20 rounded-full"></div>
            <div className="w-[2px] h-4 bg-slate-300/20 rounded-full"></div>
            <div className="w-[2px] h-4 bg-slate-300/20 rounded-full"></div>
          </div>
          <div
            className={cn(
              "popup absolute leading-none transition-all top-0  left-1/2 -translate-x-1/2 bg-slate-800 text-white flex flex-col items-center justify-center px-5 py-1.5 rounded-lg",
              isDragging
                ? "opacity-100 -translate-y-15"
                : "opacity-0 group-hover:opacity-100 group-hover:-translate-y-15",
            )}
          >
            <div className="size-4 -z-10 bg-slate-800 rounded-xs absolute bottom-0 translate-y-1 rotate-45"></div>
            <strong className="font-semibold">
              {getClosestMark(state.valueNow).toLocaleString()}
            </strong>
            <span className="text-xs font-semibold opacity-70">samples</span>
          </div>
        </div>
      )}
    />
  );
};
