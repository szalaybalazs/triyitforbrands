import Image from "next/image";
import { FunctionComponent } from "react";

interface iResourcesProps {}
const solutions = [
  {
    banner: "https://placehold.co/500x500/4F46E5/FFFFFF?text=Highlight+1",
    title: "Win New Shoppers",
    description:
      "Convert trialists into loyal customers by turning hands on product experiences into real purchase behaviour.",
  },
  {
    banner: "https://placehold.co/500x500/E11D48/FFFFFF?text=Highlight+2",
    title: "Grow Awareness",
    description:
      "Harness authentic crowd promotion to drive word-of-mouth, social buzz, and brand discovery.",
  },
  {
    banner: "https://placehold.co/500x500/059669/FFFFFF?text=Highlight+3",
    title: "Track Brand Health",
    description:
      "Monitor key brand metrics in real time to measure awareness, perception, and performance growth.",
  },
  {
    banner: "https://placehold.co/500x500/CA8A04/FFFFFF?text=Highlight+4",
    title: "Understand Category Drivers",
    description:
      "Utilising advanced data science, brands are understanding what associations really drive brand consideration and purchase, and what channels to activate in.",
  },
  {
    banner: "https://placehold.co/500x500/6366F1/FFFFFF?text=Highlight+5",
    title: "Gather Consumer Insights",
    description:
      "Access trusted, first-party data and rich insights to guide smarter marketing and innovation decisions.",
  },
  {
    banner: "https://placehold.co/500x500/EA580C/FFFFFF?text=Highlight+6",
    title: "Secure Retail Listings",
    description:
      "Prove real world demand with data-driven consumer engagement that strengthens your retail pitch.",
  },
  {
    banner: "https://placehold.co/500x500/6D28D9/FFFFFF?text=Highlight+7",
    title: "Collect Ratings & Reviews",
    description:
      "Generate genuine reviews and user generated content to build social proof and boost conversion rates.",
  },
  {
    banner: "https://placehold.co/500x500/16A34A/FFFFFF?text=Highlight+8",
    title: "Test Products & Concepts",
    description:
      "Validate new products, packaging, and positioning with real consumer feedback before you go to market.",
  },
  {
    banner: "https://placehold.co/500x500/DC2626/FFFFFF?text=Highlight+9",
    title: "Expand Mailing List & CRM",
    description:
      "Grow your owned audience by seamlessly capturing opted-in consumer data through every campaign.",
  },
];

interface iSolutionItemProps {
  banner: string;
  title: string;
  description: string;
}

const SolutionItem: FunctionComponent<iSolutionItemProps> = ({
  title,
  banner,
  description,
}) => {
  return (
    <div className="flex flex-col gap-2 w-72 group h-110 cursor-pointer transition-all border border-slate-200/40 rounded-lg bg-white shadow-xl/3 flex-shrink-0 p-1">
      <div className="overflow-hidden rounded-md bg-slate-100 h-56">
        <Image
          src={banner}
          alt={title}
          width={640}
          height={320}
          objectFit="cover"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col px-3 pb-2 flex-1 flex-shrink-0">
        <h3 className="text-xl font-semibold text-navy group-hover:underline">
          {title}
        </h3>
        <p className="text-sm text-navy/80 font-medium mt-1">{description}</p>
      </div>
    </div>
  );
};

const Solutions: FunctionComponent<iResourcesProps> = async () => {
  return (
    <div className="pb-16 overflow-hidden">
      <div className="max-w-screen-lg 2xl:max-w-screen-xl mt-6 md:mt-0 mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-navy text-center">
          Solutions for every brand
        </h2>
        <p className="text-navy font-medium mt-2 text-center max-w-screen-sm mx-auto">
          Discover the flexible, data-driven solutions brands rely on to build
          awareness, engage consumers, and drive results.
        </p>
      </div>
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-4 pb-12 pt-8 scroll-smooth 2xl:px-[calc((100vw_-_var(--breakpoint-xl))_/_2)] lg:px-[calc((100vw_-_var(--breakpoint-lg))_/_2)] px-6 overflow-x-auto">
          {solutions.map((solution, index) => (
            <SolutionItem key={index} {...solution} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Solutions;
