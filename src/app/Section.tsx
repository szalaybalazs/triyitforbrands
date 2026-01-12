import Image from "next/image";
import type { FunctionComponent } from "react";
import { cn } from "./cn";

interface iSectionProps {
  badge?: string;
  badgeInSubtitleLine?: boolean;
  subtitle?: React.ReactNode | string;
  title: React.ReactNode | string;
  description: string;
  image: React.ReactNode | string;
  reverse?: boolean;
  cta?: React.ReactNode;
}

const Section: FunctionComponent<iSectionProps> = ({
  badge,
  badgeInSubtitleLine,
  title,
  description,
  subtitle,
  image,
  reverse,
  cta,
}) => {
  return (
    <div className="relative w-full px-6 md:px-0">
      {/* <div className="grid grid-cols-2 mx-auto px-6 mt-16 mb-8"> */}
      <div
        className={cn(
          "w-full h-full flex flex-col-reverse md:grid md:grid-cols-2 min-h-[50vh] gap-8",
        )}
      >
        <div
          className={cn(
            "flex flex-col col-span-1 items-center md:items-start justify-center ",

            reverse
              ? "2xl:pr-[calc((100vw_-_var(--breakpoint-xl))_/_2)] lg:pr-[calc((100vw_-_var(--breakpoint-lg))_/_2)]"
              : "2xl:pl-[calc((100vw_-_var(--breakpoint-xl))_/_2)] lg:pl-[calc((100vw_-_var(--breakpoint-lg))_/_2)]",
          )}
        >
          <div className="flex w-full gap-4">
            <span className="text-sm md:text-md font-semibold text-brand text-center">
              {subtitle}
            </span>
            {badge && badgeInSubtitleLine && (
              <div className="flex justify-center items-center">
                <span
                  className={cn(
                    "text-xs xl:text-sm 2xl:text-lg font-semibold text-white bg-slate-700 px-4 py-1.5 rounded-full",

                    !!cta &&
                      "bg-white border border-slate-300 bg-slate-50 text-navy",
                  )}
                >
                  {badge}
                </span>
              </div>
            )}
          </div>
          <h2 className="text-2xl md:text-4xl 2xl:text-5xl font-bold text-navy mt-2 text-center md:text-left">
            {title}
          </h2>
          {badge && !badgeInSubtitleLine && (
            <span
              className={cn(
                "text-xs xl:text-sm 2xl:text-lg font-semibold text-white bg-slate-700 px-4 py-1.5 rounded-full mt-4",

                !!cta &&
                  "bg-white border border-slate-300 bg-slate-50 text-navy",
              )}
            >
              {badge}
            </span>
          )}
          <p className="text-navy font-medium mt-4 text-center md:text-left">
            {description}
          </p>
          {cta}
        </div>
        <div
          className={cn(
            reverse && "md:order-first h-150 max-w-screen overflow-hidden",
            "col-span-1",
          )}
        >
          {typeof image === "string" ? (
            <Image
              src={image}
              alt="section"
              width={1000}
              height={1000}
              className="w-full h-full object-contain max-w-96 md:max-w-none mx-auto"
            />
          ) : (
            image
          )}
        </div>
        {/* </div> */}
      </div>
    </div>
  );
};

export default Section;
