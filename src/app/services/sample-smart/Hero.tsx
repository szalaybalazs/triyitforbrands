import Image from "next/image";
import type { FunctionComponent } from "react";
import EmailButton from "../../EmailButton";

const products = [
  "/assets/samplesmart/products/product-1.png",
  "/assets/samplesmart/products/product-2.png",
  "/assets/samplesmart/products/product-3.png",
  "/assets/samplesmart/products/product-4.png",
  "/assets/samplesmart/products/product-5.png",
  "/assets/samplesmart/products/product-6.png",
  "/assets/samplesmart/products/product-7.png",
  "/assets/samplesmart/products/product-8.png",
  "/assets/samplesmart/products/product-9.png",
  "/assets/samplesmart/products/product-10.png",
  "/assets/samplesmart/products/product-11.png",
  "/assets/samplesmart/products/product-12.png",
];

type iHeroProps = {};

const Hero: FunctionComponent<iHeroProps> = () => {
  const middleItemIndex = 5;
  return (
    <div className="px-6 overflow-hidden h-[85vh] relative">
      <div className="w-full h-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto z-0 relative">
        <div className="flex flex-col items-center gap-2 w-full flex-1 text-center h-full justify-center">
          <div className="flex-1"></div>
          <h1 className="text-3xl md:text-6xl 2xl:text-7xl font-bold text-navy mt-2">
            Performance sampling for results driven brands
          </h1>
          <p className="text-navy font-medium mt-4 max-w-screen-sm mx-auto md:mx-0">
            Strategically crafted, hyper-targeted campaigns that fuel growth
          </p>
          <EmailButton className="mt-8" />
          <div className="flex-2"></div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-96">
        <div className="flex items-center justify-center max-w-screen-lg 2xl:max-w-screen-2xl mx-auto h-full relative">
          {products.map((product, i) => (
            <div
              key={product}
              className="absolute bottom-0 translate-y hover:-translate-y-4 transition-transform duration-300"
              style={{
                transformOrigin: "center min(125vw, 150vh)",
                transform: `translate(0, 10%) rotate(${(i - middleItemIndex) * 5}deg)`,
                zIndex: 10 - Math.abs(i - middleItemIndex),
              }}
            >
              <Image
                src={product}
                alt="Product"
                width={1000}
                height={1000}
                className="object-contain w-40 h-48 md:w-60 md:h-72 2xl:w-80 2xl:h-96"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
