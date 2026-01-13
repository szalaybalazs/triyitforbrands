import type { FunctionComponent } from "react";
import EmailButton from "@/app/EmailButton";

type ProductType = {
  src: string;
  rotate?: number;
  translateX?: string;
  translateY?: string;
};

const products: ProductType[] = [
  {
    src: "/assets/samplesmart/products/product-1.png",
    translateX: "140%",
    translateY: "-35%",
  },
  {
    src: "/assets/samplesmart/products/product-2.png",
    translateX: "65%",
    translateY: "-20%",
  },
  { src: "/assets/samplesmart/products/product-3.png", translateX: "10%" },
  { src: "/assets/samplesmart/products/product-4.png", translateX: "20%" },
  { src: "/assets/samplesmart/products/product-5.png", translateX: "-10%" },
  { src: "/assets/samplesmart/products/product-6.png" }, //middle item
  { src: "/assets/samplesmart/products/product-7.png", translateX: "10%" },
  { src: "/assets/samplesmart/products/product-8.png", translateX: "-15%" },
  { src: "/assets/samplesmart/products/product-9.png" },
  {
    src: "/assets/samplesmart/products/product-10.png",
    translateX: "-70%",
    translateY: "-15%",
  },
  {
    src: "/assets/samplesmart/products/product-11.png",
    translateX: "-200%",
    translateY: "-30%",
  },
  {
    src: "/assets/samplesmart/products/product-12.png",
    translateX: "-280%",
    translateY: "-35%",
  },
];

type iHeroProps = {};

const Hero: FunctionComponent<iHeroProps> = () => {
  const middleItemIndex = 5;
  return (
    <div className="px-6 overflow-hidden h-[90vh] relative bg-[linear-gradient(to_bottom,#1f1a3d,#5ebfc4)]">
      <div className="w-full h-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto z-0 relative">
        <div className="flex flex-col items-center gap-2 w-full flex-1 text-center h-full justify-center">
          <div className="flex-1"></div>
          <h1 className="text-3xl md:text-5xl 2xl:text-7xl text-white mt-2">
            Performance sampling for results driven&nbsp;brands
          </h1>
          <p className="text-white md:text-xl font-medium mt-4 max-w-screen-sm mx-auto md:mx-0">
            Strategically crafted, hyper-targeted campaigns that fuel growth
          </p>
          <EmailButton className="mt-8" />
          <div className="flex-2"></div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-96">
        <div className="flex items-center justify-center max-w-screen-lg 2xl:max-w-screen-2xl mx-auto h-full relative">
          {products.map((product, i) => {
            const rotation = product.rotate ?? (i - middleItemIndex) * 5;
            const tx = product.translateX ?? "0";
            const ty = product.translateY ?? "10%";

            return (
              <div
                key={product.src}
                className="absolute scale-150 bottom-0 translate-y-120 hover:translate-y-112 transition-transform duration-300 flex justify-center pointer-events-none"
                style={{
                  transformOrigin: "center min(125vw, 150vh)",
                  transform: `translate(${tx}, ${ty}) rotate(${rotation}deg)`,
                  zIndex: 10 - Math.abs(i - middleItemIndex),
                }}
              >
                {/** biome-ignore lint/performance/noImgElement: Image messes up resizing */}
                <img
                  src={product.src}
                  alt="Product"
                  loading="lazy"
                  className="h-[20vh] min-h-[120px] max-h-[280px] w-auto pointer-events-auto select-none cursor-pointer"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Hero;
