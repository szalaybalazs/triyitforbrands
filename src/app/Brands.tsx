"use client";

import { FunctionComponent, useLayoutEffect, useMemo, useState } from "react";

const brands = [
  "https://placehold.co/200x120/4F46E5/FFFFFF?text=Brand+1",
  "https://placehold.co/200x120/7C3AED/FFFFFF?text=Brand+2",
  "https://placehold.co/200x120/DC2626/FFFFFF?text=Brand+3",
  "https://placehold.co/200x120/059669/FFFFFF?text=Brand+4",
  "https://placehold.co/200x120/EA580C/FFFFFF?text=Brand+5",
  "https://placehold.co/200x120/DB2777/FFFFFF?text=Brand+6",
  "https://placehold.co/200x120/0891B2/FFFFFF?text=Brand+7",
  "https://placehold.co/200x120/65A30D/FFFFFF?text=Brand+8",
  "https://placehold.co/200x120/CA8A04/FFFFFF?text=Brand+9",
  "https://placehold.co/200x120/9333EA/FFFFFF?text=Brand+10",
];
const brands2 = [
  "https://placehold.co/200x120/4F46E5/FFFFFF?text=Brand+11",
  "https://placehold.co/200x120/7C3AED/FFFFFF?text=Brand+12",
  "https://placehold.co/200x120/DC2626/FFFFFF?text=Brand+13",
  "https://placehold.co/200x120/059669/FFFFFF?text=Brand+14",
  "https://placehold.co/200x120/EA580C/FFFFFF?text=Brand+15",
  "https://placehold.co/200x120/DB2777/FFFFFF?text=Brand+16",
  "https://placehold.co/200x120/0891B2/FFFFFF?text=Brand+17",
  "https://placehold.co/200x120/65A30D/FFFFFF?text=Brand+18",
  "https://placehold.co/200x120/CA8A04/FFFFFF?text=Brand+19",
  "https://placehold.co/200x120/9333EA/FFFFFF?text=Brand+20",
];

interface iBrandsProps {}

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
    return width * 20;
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
          <div key={`row1-${index}`} className="flex-shrink-0 mx-2 md:mx-3">
            <img
              src={brand}
              alt={`Brand ${(index % brands.length) + 1}`}
              className="h-20 w-32 object-cover"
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
          <div key={`row2-${index}`} className="flex-shrink-0 mx-2 md:mx-3">
            <img
              src={brand}
              alt={`Brand ${(index % brands.length) + 1}`}
              className="h-20 w-32 object-cover"
            />
          </div>
        ))}
      </div>
      <span className="text-xs text-navy/50 text-center font-medium mt-4 block">
        &middot; Logos and product packaging designs featured are owned by the
        respective brands &middot;
      </span>
    </div>
  );
};

export default Brands;
