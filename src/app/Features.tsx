"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const features: Record<
  string,
  {
    subtitle: string;
    cards: { title: string; description: string; image: string }[];
  }
> = {
  "Sample Smart": {
    subtitle:
      "Sample Smart is a platform that allows you to sample products to your target audience.",
    cards: [
      {
        title: "Hyper-Targetting with ZERO waste",
        description:
          "AI-powered targeting matches your products with consumers most likely to convert to long-term customers",
        image: "/assets/features/samplesmart/sample-smart-hyper-targeting.jpg",
      },
      {
        title: "Stackable strategic objectives for max ROI",
        description:
          "Seamlessly connect physical sampling with digital touchpoints for enhanced consumer engagement",
        image:
          "/assets/features/samplesmart/sample-smart-stackableobjectives.jpg",
      },
      {
        title: "Deeply engaging educational brand experiences",
        description:
          "Minimize waste with precise distribution and eco-friendly sampling solutions",
        image:
          "/assets/features/samplesmart/sample-smart-sections-deeplyengaging.jpg",
      },
      {
        title: "360° Reporting and guaranteed Results",
        description:
          "Ensure regulatory compliance and quality control throughout the sampling journey",
        image: "/assets/features/samplesmart/sample-smart-360reporting.jpg",
      },
    ],
  },
  "Brand Tracker 360": {
    subtitle:
      "Brand Tracker 360 is a platform that allows you to track your brand's performance.",
    cards: [
      {
        title: "Full-funnel brand tracking",
        description:
          "Gain a 360° view of brand equity, sales, NPS, campaign effectiveness, and more through always-on analytics.",
        image:
          "/assets/features/brandtracker/Full-Funel-Brand-Tracking-min.png",
      },
      {
        title: "Advanced analysis with interactive filters",
        description:
          "Dip in and out of tracking, launch in under 48 hours, with detailed dashboards and actionable insights.",
        image:
          "/assets/features/brandtracker/Advanced-Analysis-Interactive-Filters-min.png",
      },
      {
        title: "Bigger sample sizes and lower costs",
        description:
          "Survey and segment any UK population using proprietary active panel and digital audience data.",
        image:
          "/assets/features/brandtracker/Bigger-Sample-Sizes-Lower-Costs-min.png",
      },
      {
        title: "Specialist support for more actionable insight",
        description:
          "See all of your brand health and sales metrics in a centralized, easy-to-use dashboard.",
        image:
          "/assets/features/brandtracker/Specialist-Support-Actionable-Insights-min.png",
      },
    ],
  },
  "Validate Now": {
    subtitle:
      "Validate Now is a platform that allows you to validate your product.",
    cards: [
      {
        title: "Reach any audience - ask them anything",
        description:
          "Send your product to hundreds of consumers to interact with your products in real environments.",
        image:
          "/assets/features/validatenow/Reach-Any-Audience-Ask-Anything.png",
      },
      {
        title: "More respondents for a fraction of the cost",
        description:
          "Quickly collect survey and feedback data from your target audience for innovation, launch, or claim tests.",
        image:
          "/assets/features/validatenow/More-Respondents-Fraction-Cost-min.png",
      },
      {
        title: "Interactive reports with custom filters",
        description:
          "Uncover concrete ways to improve and optimize your product, messaging, and go-to-market approach.",
        image:
          "/assets/features/validatenow/Interactive-Reports-Custom-Filters.png",
      },
      {
        title: "Simple, fast setup with 360° support",
        description:
          "Launch tests in days, see dashboards, UGC, and always own your results.",
        image: "/assets/features/validatenow/Simple-Fast-Setup-360-Support.png",
      },
    ],
  },
  "Home Hub": {
    subtitle:
      "Home Hub is a platform that allows you to connect with your target audience.",
    cards: [
      {
        title: "Test any product with any target audience",
        description:
          "Connect directly with millions of engaged, curious UK consumers on their product discovery journey.",
        image: "/assets/features/homehub/Home-Hub-sections-testanyproduct.jpg",
      },
      {
        title: "Benchmark competitors and fuel NPD success",
        description:
          "Drive conversion, lead generation, and feedback collection through integrated digital experiences.",
        image: "/assets/features/homehub/Home-Hub-sections-benchmark.jpg",
      },
      {
        title: "Robust data from more testers and less budget",
        description:
          "Flexible campaign formats: from instant wins and paid leads to D2C shops and rewarding UGC and reviews.",
        image: "/assets/features/homehub/Home-Hub-sections-robustdata.jpg",
      },
      {
        title: "Plug & Play - full service set up & execution",
        description:
          "Easily integrate your brand, products, and objectives into the Home Hub ecosystem.",
        image: "/assets/features/homehub/Home-Hub-sections-plugandplay.jpg",
      },
    ],
  },
};

const PRODUCTS = Object.keys(features);

const TOTAL_DURATION = 30_000;

export const Features = () => {
  const timeout = useRef<NodeJS.Timeout | null>(null);
  const lastChangeRef = useRef<number>(0);
  const [currentProduct, setCurrentProduct] = useState<string>(
    PRODUCTS[0] || "",
  );

  const feature = features[currentProduct];

  const _handleNextProduct = useCallback(() => {
    clearTimeout(timeout.current!);
    setCurrentProduct((prev) => {
      const productIndex = PRODUCTS.indexOf(prev);
      const next = (PRODUCTS.length + (productIndex + 1)) % PRODUCTS.length;
      return PRODUCTS[next];
    });

    lastChangeRef.current = Date.now();
    timeout.current = setTimeout(() => {
      _handleNextProduct();
    }, TOTAL_DURATION / PRODUCTS.length);
  }, []);

  useEffect(() => {
    _handleNextProduct();

    return () => {
      if (timeout.current) clearTimeout(timeout.current);
    };
  }, [_handleNextProduct]);

  const _handleProductClick = (product: string) => {
    if (timeout.current) clearTimeout(timeout.current);
    setCurrentProduct(product);
    lastChangeRef.current = Date.now();
    timeout.current = setTimeout(() => {
      _handleNextProduct();
    }, TOTAL_DURATION / PRODUCTS.length);
  };

  return (
    <div className="px-6">
      <div className="w-full max-w-screen-lg 2xl:max-w-screen-xl mx-auto">
        <div
          className="w-full bg-slate-100 border border-slate-200/40 rounded-2xl overflow-hidden"
          style={{
            display: "grid",
          }}
        >
          <div className="min-h-100 grid grid-cols-2 md:grid-cols-4 p-1 gap-1">
            {feature.cards.map((feature, index) => (
              <div
                key={`${currentProduct}-${index}`}
                style={{
                  opacity: 0,
                  transform: "translateY(40%)",
                  animation: `slide-up 1000ms ease-out forwards ${
                    index * 320
                  }ms`,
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
                    <div className="md:text-lg font-semibold text-navy text-center">
                      {feature.title}
                    </div>
                    <div className="text-xs md:text-sm text-slate-500 text-center font-medium mt-0.5 sm:mt-2">
                      {feature.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="px-4 font-semibold text-navy py-3 text-center relative z-10 bg-gradient-to-b from-transparent to-bg-slate-100">
            {feature.subtitle}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1 mt-1 px-2">
          {Object.keys(features).map((feature) => (
            // biome-ignore lint/a11y/noStaticElementInteractions: <explanation>
            // biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
            <div
              onClick={() => _handleProductClick(feature)}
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
