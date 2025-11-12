import Image from "next/image";
import DemoButton from "./DemoButton";
import {
  BrandTracker,
  Ihut,
  SampleSmart,
  ValidateNow,
} from "./components/icons";

export const SERVICES = {
  SAMPLE_SMART: <SampleSmart />,
  HOME_HUB: <Ihut />,
  BRAND_TRACKER_360: <BrandTracker />,
  VALIDATE_NOW: <ValidateNow />,
};

export const Services = () => {
  return (
    <div className="max-w-screen-lg 2xl:max-w-screen-xl mx-auto px-6 mt-16 pb-6">
      <div className="w-full h-full relative overflow-hidden flex flex-col items-center justify-center">
        <div className="relative w-full h-full">
          <Image
            src="/assets/services.png"
            alt="Services"
            width={1000}
            height={1000}
          />
        </div>
        <DemoButton
          className="mt-8"
          label="Explore Our Platform"
          href="/products"
        />
      </div>
    </div>
  );
};
