import Image from "next/image";

const objectives = [
  {
    title: "Customer Acquisition",
    subtitle: "56% conversion to purchase",
    image: "https://placehold.co/100x100/818cf8/FFFFFF?text=Icon",
  },
  {
    title: "Consumer Insights",
    subtitle: "319,017 custom questions answered",
    image: "https://placehold.co/100x100/fb7185/FFFFFF?text=Icon",
  },
  {
    title: "Social Posting",
    subtitle: "9,618 authentic social posts",
    image: "https://placehold.co/100x100/34d399/FFFFFF?text=Icon",
  },
  {
    title: "Retail Sell-in Data",
    subtitle: "7,472 Tesco shoppers proving demand",
    image: "https://placehold.co/100x100/fbbf24/FFFFFF?text=Icon",
  },
  {
    title: "Mailing List",
    subtitle: "42% opt-in to the brand mailing list",
    image: "https://placehold.co/100x100/fb7185/FFFFFF?text=Icon",
  },
  {
    title: "Ratings & Reviews",
    subtitle: "447 genuine reviews on retailer sites",
    image: "https://placehold.co/100x100/22d3ee/FFFFFF?text=Icon",
  },
];

export const Objectives = () => {
  return (
    <div className="px-6">
      <div className="w-full h-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto z-0 relative">
        <div className="flex flex-col items-center gap-2 w-full flex-1 text-center h-full justify-center">
          <h2 className="text-2xl md:text-4xl 2xl:text-5xl font-bold text-navy mt-2 text-center">
            Align objectives to maximise returns
          </h2>
          <div className="w-full relative flex mt-12 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {objectives.map((objective) => (
              <div
                key={objective.title}
                className="flex flex-col items-center bg-white border border-slate-200/40 shadow-xl/2 rounded-xl overflow-hidden pb-4"
              >
                <Image
                  src={objective.image}
                  alt={objective.title}
                  width={1000}
                  height={1000}
                  className="object-cover h-56 border-b border-slate-200/40"
                />
                <h3 className="font-semibold text-navy mt-4 text-left md:text-center">
                  {objective.title}
                </h3>
                <p className="text-xs text-navy/70 font-medium text-left mt-0.25 md:text-center">
                  {objective.subtitle}
                </p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center flex-wrap gap-3 mt-6">
            <div className="text-sm font-semibold text-white bg-indigo-500 border border-indigo-600/40 rounded-full px-4 py-1.5">
              Win new shoppers
            </div>
            <div className="text-sm font-semibold text-white bg-rose-500 border border-rose-600/30 rounded-full px-4 py-1.5">
              Gather Data & Insights
            </div>
            <div className="text-sm font-semibold text-white bg-emerald-500 border border-emerald-600/30 rounded-full px-4 py-1.5">
              Grow Awareness
            </div>
            <div className="text-sm font-semibold text-white bg-amber-500 border border-amber-600/30 rounded-full px-4 py-1.5">
              Secure Retail Listings
            </div>
            <div className="text-sm font-semibold text-white bg-sky-500 border border-sky-600/30 rounded-full px-4 py-1.5">
              Collect Content
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
