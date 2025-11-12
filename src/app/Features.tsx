"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const features: Record<
  string,
  { title: string; description: string; image: string }[]
> = {
  "Sample Smart": [
    {
      title: "Smart Audience Matching",
      description:
        "AI-powered targeting matches your products with consumers most likely to convert to long-term customers",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
    {
      title: "Digital Integration",
      description:
        "Seamlessly connect physical sampling with digital touchpoints for enhanced consumer engagement",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
    {
      title: "Sustainability Focus",
      description:
        "Minimize waste with precise distribution and eco-friendly sampling solutions",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
    {
      title: "Compliance Management",
      description:
        "Ensure regulatory compliance and quality control throughout the sampling journey",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
  ],
  "Brand Tracker 360": [
    {
      title: "Full-Funnel Brand Tracking",
      description:
        "Gain a 360° view of brand equity, sales, NPS, campaign effectiveness, and more through always-on analytics.",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
    {
      title: "Rapid Launch & Results",
      description:
        "Dip in and out of tracking, launch in under 48 hours, with detailed dashboards and actionable insights.",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
    {
      title: "360° Audience Access",
      description:
        "Survey and segment any UK population using proprietary active panel and digital audience data.",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
    {
      title: "All-in-One Dashboard",
      description:
        "See all of your brand health and sales metrics in a centralized, easy-to-use dashboard.",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
  ],
  "Validate Now": [
    {
      title: "Real-World Product Validation",
      description:
        "Send your product to hundreds of consumers to interact with your products in real environments.",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
    {
      title: "Instant Insights",
      description:
        "Quickly collect survey and feedback data from your target audience for innovation, launch, or claim tests.",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
    {
      title: "Actionable Consumer Feedback",
      description:
        "Uncover concrete ways to improve and optimize your product, messaging, and go-to-market approach.",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
    {
      title: "Results in Days",
      description:
        "Launch tests in days, see dashboards, UGC, and always own your results.",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
  ],
  "Home Hub": [
    {
      title: "The UK's Product Discovery Hub",
      description:
        "Connect directly with millions of engaged, curious UK consumers on their product discovery journey.",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
    {
      title: "Digital Sampling & Commerce",
      description:
        "Drive conversion, lead generation, and feedback collection through integrated digital experiences.",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
    {
      title: "Campaign Flexibility",
      description:
        "Flexible campaign formats: from instant wins and paid leads to D2C shops and rewarding UGC and reviews.",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
    {
      title: "Plug & Play Integrations",
      description:
        "Easily integrate your brand, products, and objectives into the Home Hub ecosystem.",
      image: "https://placehold.co/1000x1000?text=Icon",
    },
  ],
};

const PRODUCTS = Object.keys(features);

const TOTAL_DURATION = 30_000;

export const Features = () => {
  const [currentProduct, setCurrentProduct] = useState<string>(
    PRODUCTS[0] || ""
  );

  const featureList = features[currentProduct];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProduct((prev) => {
        const productIndex = PRODUCTS.indexOf(prev);
        const next = (PRODUCTS.length + (productIndex + 1)) % PRODUCTS.length;
        return PRODUCTS[next];
      });
    }, TOTAL_DURATION / PRODUCTS.length);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="px-6">
      <div className="w-full max-w-screen-lg 2xl:max-w-screen-xl mx-auto">
        <div
          className="w-full min-h-100 bg-slate-100 border border-slate-200/40 rounded-2xl grid grid-cols-2 md:grid-cols-4 p-1 gap-1 overflow-hidden"
          style={{
            display: "grid",
          }}
        >
          {featureList.map((feature, index) => (
            <div
              key={`${currentProduct}-${index}`}
              style={{
                opacity: 0,
                transform: "translateY(40%)",
                animation: `slide-up 700ms ease-out forwards ${index * 320}ms`,
              }}
              className="flex flex-col items-center gap-2 h-full forwards bg-white border border-slate-200/70 rounded-xl"
            >
              <div className="flex flex-col items-center gap-2 h-full">
                <div className="text-2xl font-semibold text-navy flex-1 flex items-center justify-center rounded-t-xl">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={1000}
                    height={1000}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <div className="flex-[2] p-4 pt-0">
                  <div className="md:text-lg font-semibold text-navy">
                    {feature.title}
                  </div>
                  <div className="text-xs md:text-sm text-slate-500 font-medium mt-0.5 sm:mt-2">
                    {feature.description}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1 mt-1 px-2">
          {Object.keys(features).map((feature) => (
            <div
              key={feature}
              className="flex flex-col items-center gap-1 relative z-5 border border-slate-200/40 bg-slate-100 rounded-full py-1.5 overflow-hidden"
            >
              <div className="text-[10px] md:text-xs font-semibold text-navy z-5">
                {feature}
              </div>
              <div
                className="absolute top-0 left-0 w-full h-full bg-slate-300"
                style={{
                  width: feature === currentProduct ? "100%" : "0%",
                  animation:
                    feature === currentProduct
                      ? `progress-bar ${TOTAL_DURATION / 4}ms linear infinite`
                      : undefined,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
