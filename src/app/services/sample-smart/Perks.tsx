import Image from "next/image";
import type { FunctionComponent } from "react";

const perks = [
  {
    title: "Hyper-targeting",
    description:
      "Pinpoint and engage your ideal target audience with real precision – there’s over 1,000,000 unique consumer profiles to choose from.",
    image: "/assets/samplesmart/perks/Hyper-targeting Icon.svg",
  },
  {
    title: "Zero waste",
    description:
      "Eliminate sampling waste and ensure every product trial lands in the hands of the right consumer – delivering the ultimate experience.",
    image: "/assets/samplesmart/perks/Zero Waste Icon.svg",
  },
  {
    title: "Deep Engagement",
    description:
      "Educate target consumers in the comfort of home – creating a meaningful experience that interrupts existing brand loyalty.",
    image: "/assets/samplesmart/perks/Deep Engagement Icon.svg",
  },
  {
    title: "Real Results",
    description:
      "Fully measure the impact and direct return from every sample – with in-depth campaign and product performance reporting.",
    image: "/assets/samplesmart/perks/Real Results Icon.svg",
  },
  {
    title: "Simple Set Up",
    description:
      "Sit back, relax and watch the magic happen! Campaign set up is done-for-you, giving you more time to focus on what’s important.",
    image: "/assets/samplesmart/perks/Simple Setup Icon.svg",
  },
  {
    title: "Free Artwork & Print",
    description:
      "Every sample is accompanied by beautifully designed, educational supporting artwork – designed and printed completely free of charge.",
    image: "/assets/samplesmart/perks/Free Artwork Icon.svg",
  },
  {
    title: "Advanced reporting",
    description:
      "Analyse results quickly and effectively with slick, interactive data visualisations – all in one, easy to access, shareable insights portal.",
    image: "/assets/samplesmart/perks/Advanced Reporting Icon.svg",
  },
  {
    title: "End-to-end Support",
    description:
      "An expert team of passionate data, tech & marketing geeks are with you every step of the way – we do all the heavy lifting, start to finish.",
    image: "/assets/samplesmart/perks/End-to-end Support Icon.svg",
  },
];

type iHeroProps = {};

const Perks: FunctionComponent<iHeroProps> = () => {
  return (
    <div className="px-6 overflow-hidden">
      <div className="w-full h-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto z-0 relative">
        <div className="flex flex-col items-center gap-2 w-full flex-1 text-center h-full justify-center">
          <h2 className="text-2xl md:text-4xl 2xl:text-5xl font-bold text-navy mt-2 text-center">
            Why brands choose Performance Sampling
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 gap-y-8 w-full mt-8">
            {perks.map((perk) => (
              <div
                key={perk.title}
                className="flex flex-col items-center justify-center"
              >
                <Image
                  src={perk.image}
                  alt={perk.title}
                  width={1000}
                  height={1000}
                  className="w-full h-full px-15 py-8 object-cover rounded-md"
                />
                <h3 className="text-lg font-semibold text-navy">
                  {perk.title}
                </h3>
                <p className="text-xs text-navy/70 font-medium mt-2">
                  {perk.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Perks;
