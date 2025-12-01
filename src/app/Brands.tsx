"use client";

import {
  type FunctionComponent,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";

const brands = [
  "/assets/logos/logo1.png",
  "/assets/logos/logo2.png",
  "/assets/logos/logo3.png",
  "/assets/logos/logo4.png",
  "/assets/logos/logo5.png",
  "/assets/logos/logo6.png",
  "/assets/logos/logo7.png",
  "/assets/logos/logo8.png",
  "/assets/logos/logo9.png",
  "/assets/logos/logo10.png",
  "/assets/logos/logo11.png",
  "/assets/logos/logo12.png",
  "/assets/logos/logo13.png",
  "/assets/logos/logo14.png",
  "/assets/logos/logo15.png",
  "/assets/logos/logo16.png",
  "/assets/logos/logo17.png",
  "/assets/logos/logo18.png",
  "/assets/logos/logo19.png",
  "/assets/logos/logo20.png",
  "/assets/logos/logo21.png",
  "/assets/logos/logo22.png",
  "/assets/logos/logo23.png",
  "/assets/logos/logo24.png",
  "/assets/logos/logo25.png",
  "/assets/logos/logo26.png",
  "/assets/logos/logo27.png",
  "/assets/logos/logo28.png",
  "/assets/logos/logo29.png",
  "/assets/logos/logo30.png",
];
const brands2 = [
  "/assets/logos/logo31.png",
  "/assets/logos/logo32.png",
  "/assets/logos/logo33.png",
  "/assets/logos/logo34.png",
  "/assets/logos/logo35.png",
  "/assets/logos/logo36.png",
  "/assets/logos/logo37.png",
  "/assets/logos/logo38.png",
  "/assets/logos/logo39.png",
  "/assets/logos/logo40.png",
  "/assets/logos/logo41.png",
  "/assets/logos/logo42.png",
  "/assets/logos/logo43.png",
  "/assets/logos/logo44.png",
  "/assets/logos/logo45.png",
  "/assets/logos/logo46.png",
  "/assets/logos/logo47.png",
  "/assets/logos/logo48.png",
  "/assets/logos/logo49.png",
  "/assets/logos/logo50.png",
  "/assets/logos/logo51.png",
  "/assets/logos/logo52.png",
  "/assets/logos/logo53.png",
  "/assets/logos/logo54.png",
  "/assets/logos/logo55.png",
  "/assets/logos/logo56.png",
  "/assets/logos/logo57.png",
  "/assets/logos/logo58.png",
  "/assets/logos/logo59.png",
  "/assets/logos/logo60.png",
  "/assets/logos/logo61.png",
  "/assets/logos/logo62.png",
];

type iBrandsProps = {};

const Brands: FunctionComponent<iBrandsProps> = () => {
  const [width, setWidth] = useState(0);
  // Duplicate the brands array to create seamless infinite scroll
  const duplicatedBrands = [...brands, ...brands, ...brands, ...brands];
  const duplicatedBrands2 = [...brands2, ...brands2, ...brands2, ...brands2];

  useLayoutEffect(() => {
    setWidth(window.innerWidth);
    const _handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener("resize", _handleResize);

    return () => {
      window.removeEventListener("resize", _handleResize);
    };
  }, []);

  const duration = useMemo(() => {
    return width * 10;
  }, [width]);

  return (
    <div
      className="w-full overflow-hidden py-16"
      // style={{ transform: "rotate(2deg)" }}
    >
      <div
        style={{
          animationDuration: `${duration}ms`,
        }}
        className="flex animate-scroll-left"
      >
        {duplicatedBrands.map((brand, index) => (
          <div
            key={`row1-${index}`}
            className="flex-shrink-0 mx-6 md:mx-8 -translate-x-24"
          >
            <img
              src={brand}
              alt={`Brand ${(index % brands.length) + 1}`}
              className="h-16 w-24 object-contain"
            />
          </div>
        ))}
      </div>

      <div
        style={{
          animationDuration: `${duration}ms`,
        }}
        className="flex pl-5 animate-scroll-right mt-4 md:mt-6"
      >
        {duplicatedBrands2.map((brand, index) => (
          <div key={`row2-${index}`} className="flex-shrink-0 mx-6 md:mx-8">
            <img
              src={brand}
              alt={`Brand ${(index % brands.length) + 1}`}
              className="h-16 w-24 object-contain"
            />
          </div>
        ))}
      </div>
      <span className="text-xs text-navy/50 text-center font-medium mt-12 block">
        &middot; Logos and product packaging designs featured are owned by the
        respective brands &middot;
      </span>
    </div>
  );
};

export default Brands;
