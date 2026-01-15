import Image from "next/image";
import { cn } from "@/app/cn";

const types = [
  {
    logo: "/assets/samplesmart/types/product-shot-for-circles-shared.jpg",
    background: "/assets/samplesmart/types/Shared-Campaign-Box.jpg",
    title: "Shared",
    description: "Fixed schedule - limited capacity",
  },
  {
    logo: "/assets/samplesmart/types/product-shot-for-circles-letterbox.jpg",
    background: "/assets/samplesmart/types/letterbox-Campaign-Bag.jpg",
    title: "Letterbox",
    description: "Your schedule - unlimited capacity ",
  },
  {
    logo: "/assets/samplesmart/types/product-shot-for-circles-bespoke.jpg",
    background: "/assets/samplesmart/types/Bespoke-Campaign-Box.jpg",
    title: "Bespoke",
    description: "Your schedule - unlimited capacity",
  },
];
export const Types = () => {
  return (
    <div className="grid md:grid-cols-3 min-h-[80vh] 2xl:min-h-[60vh]">
      {types.map((type, i) => (
        <div
          key={type.title}
          className={cn(
            "flex flex-col items-center justify-center",
            i > 0 && "border-t-4 md:border-t-0 md:border-l-4 border-white",
          )}
          style={{
            backgroundImage: `url(${type.background})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="flex flex-col sm:flex-row sm:w-full sm:min-w-[40vh] md:flex-col items-center justify-start flex-1 min-h-[40vh] pt-4 md:pt-14">
            <Image
              src={type.logo}
              alt={type.title}
              width={128}
              height={128}
              className="rounded-full size-16 md:size-32 border-4 border-white"
            />
            <div className="h-16 md:h-24 w-1 bg-white -translate-y-1" />
            <div className="size-3 md:size-4 bg-white rounded-full -translate-y-1/2" />
          </div>
          <div className="flex-1"></div>
          <div className="flex flex-col items-center justify-end mb-6 p-4 bg-white/80 rounded-md">
            <h3 className="text-lg font-semibold text-black">{type.title}</h3>
            <p className="text-sm text-black/70 font-medium">
              {type.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
