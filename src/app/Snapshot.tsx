import { ChevronLeft, ChevronRight } from "@mynaui/icons-react";
import Image from "next/image";
import Link from "next/link";
import { FunctionComponent } from "react";

interface iSnapshot {
  brand: string;
  brandLogo: string;
  title: string;
  subtitle: string;
  highlights: {
    banner: string;
    title: string;
    description: string;
  }[];
}

const snapshots: iSnapshot[] = [
  {
    brand: "THG",
    brandLogo: "/assets/testimonials/thg/logo.png",
    title: "Performance Sampling",
    subtitle: "20,000+ Samples Delivered",
    highlights: [
      {
        banner: "https://placehold.co/500x500/4F46E5/FFFFFF?text=Highlight+1",
        title: "53%",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum vero at facilis fuga ducimus id adipisci.",
      },
      {
        banner: "https://placehold.co/500x500/4F46E5/FFFFFF?text=Highlight+2",
        title: "1,8 Million",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum vero at facilis fuga ducimus id adipisci.",
      },
      {
        banner: "https://placehold.co/500x500/4F46E5/FFFFFF?text=Highlight+3",
        title: "100%",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum vero at facilis fuga ducimus id adipisci.",
      },
      {
        banner: "https://placehold.co/500x500/4F46E5/FFFFFF?text=Highlight+4",
        title: "560k",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum vero at facilis fuga ducimus id adipisci.",
      },
    ],
  },
];
interface iSnapshotProps {}

const Snapshot: FunctionComponent<iSnapshotProps> = () => {
  const snapshot = snapshots[0];
  return (
    <div className="px-6 bg-slate-100 mt-12 mb-8 min-h-[80vh] h-full flex flex-1 flex-col">
      <div className="max-w-screen-lg 2xl:max-w-screen-xl mx-auto flex flex-col h-full flex-1">
        <header className="flex flex-col text-center md:text-left md:flex-row gap-8 items-center py-16">
          <Image
            src={snapshot.brandLogo}
            alt={snapshot.brand}
            width={500}
            height={500}
            className="object-contain block size-32 md:size-48"
          />

          <div className="flex flex-col gap-2 flex-[3]">
            <span className="text-sm font-semibold text-brand">
              {snapshot.brand}
            </span>
            <h2 className="text-lg md:text-1xl lg:text-2xl font-bold text-navy">
              {snapshot.title}
            </h2>
            <p className="text-navy text-2xl md:text-3xl lg:text-4xl font-bold">
              {snapshot.subtitle}
            </p>
          </div>
        </header>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 gap-y-12">
          {snapshot.highlights.map((highlight, index) => {
            return (
              <div
                key={index}
                className="flex flex-col text-center appear opacity-0"
                style={{ animationDelay: `${index * 0.32}s` }}
              >
                <Image
                  src={highlight.banner}
                  alt={highlight.title}
                  width={500}
                  height={500}
                />
                <h3 className="text-3xl md:text-3xl lg:text-4xl xl:text-6xl font-bold text-navy mt-8 md:mt-12">
                  {highlight.title}
                </h3>
                <p className="text-navy/70 text-sm md:text-base font-medium mt-2">
                  {highlight.description}
                </p>
              </div>
            );
          })}
        </div>
        <div className="flex-1"></div>
        <footer className="mt-16 mb-8 flex flex-col items-center gap-8">
          <div className="flex items-center gap-2 justify-center">
            <ChevronLeft className="size-4 stroke-[2.5px] text-navy/40" />
            <div className="size-4 rounded-full border-2 border-brand bg-brand"></div>
            <div className="size-4 rounded-full border-2 border-slate-400"></div>
            <div className="size-4 rounded-full border-2 border-slate-400"></div>
            <div className="size-4 rounded-full border-2 border-slate-400"></div>
            <ChevronRight className="size-4 stroke-[2.5px] text-navy/40" />
          </div>
          <Link
            href="/testimonials"
            className="text-sm text-navy/70 font-medium hover:underline group flex items-center gap-1"
          >
            See All Testimonials
            <ChevronRight className="size-4 stroke-[2.5px] group-hover:translate-x-0.5 transition-all duration-300 text-navy/70" />
          </Link>
        </footer>
      </div>
    </div>
  );
};

export default Snapshot;
