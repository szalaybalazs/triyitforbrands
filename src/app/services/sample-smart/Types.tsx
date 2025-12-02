import { cn } from "@/app/cn";
import Image from "next/image";

const types = [
  {
    logo: "https://placehold.co/100x100/818cf8/FFFFFF?text=Icon",
    background: "https://placehold.co/100x100/64748b/FFFFFF",
    title: "Shared",
    description: "Fixed schedule - limited capacity",
  },
  {
    logo: "https://placehold.co/100x100/818cf8/FFFFFF?text=Icon",
    background: "https://placehold.co/100x100/64748b/FFFFFF",
    title: "Letterbox",
    description: "Your schedule - unlimited capacity ",
  },
  {
    logo: "https://placehold.co/100x100/818cf8/FFFFFF?text=Icon",
    background: "https://placehold.co/100x100/64748b/FFFFFF",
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
          <div className="flex flex-col items-center justify-center flex-1 min-h-[40vh]">
            <Image
              src={type.logo}
              alt={type.title}
              width={100}
              height={100}
              className="rounded-full size-32 border-4 border-white"
            />
            <div className="h-24 w-1 bg-white -translate-y-1" />
            <div className="size-4 bg-white rounded-full -translate-y-1/2" />
          </div>
          <div className="flex flex-col items-center justify-end flex-1 pb-6">
            <h3 className="text-lg font-semibold text-white">{type.title}</h3>
            <p className="text-sm text-white/70 font-medium">
              {type.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
