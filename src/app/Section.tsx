import Image from "next/image";
import { FunctionComponent } from "react";
import DemoButton from "./DemoButton";
import { cn } from "./cn";

interface iSectionProps {
  subtitle: string;
  title: string;
  description: string;
  image: React.ReactNode | string;
  reverse?: boolean;
}

const Section: FunctionComponent<iSectionProps> = ({
  title,
  description,
  subtitle,
  image,
  reverse,
}) => {
  return (
    <div className="relative w-full">
      {/* <div className="grid grid-cols-2 mx-auto px-6 mt-16 mb-8"> */}
      <div
        className={cn(
          "w-full h-full flex flex-col-reverse md:grid md:grid-cols-2 min-h-[50vh] gap-8"
        )}
      >
        <div className="flex flex-col col-span-1 items-center md:items-start justify-center 2xl:pr-[calc((100vw_-_var(--breakpoint-xl))_/_2)] lg:pr-[calc((100vw_-_var(--breakpoint-lg))_/_2)]">
          <span className="text-sm md:text-md font-semibold text-brand text-center">
            {subtitle}
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-navy mt-2 text-center md:text-left">
            {title}
          </h2>
          <p className="text-navy font-medium mt-2 text-center md:text-left">
            {description}
          </p>
          <DemoButton className="mt-8" />
        </div>
        <div
          className={cn(
            reverse && "md:order-first h-150 max-w-screen overflow-hidden",
            "col-span-1"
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
