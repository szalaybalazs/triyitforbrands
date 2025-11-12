import {
  BrandTracker,
  Ihut,
  SampleSmart,
  ValidateNow,
} from "./components/icons";
import DemoButton from "./DemoButton";
import { Features } from "./Features";

export const SERVICES = {
  SAMPLE_SMART: <SampleSmart />,
  HOME_HUB: <Ihut />,
  BRAND_TRACKER_360: <BrandTracker />,
  VALIDATE_NOW: <ValidateNow />,
};

export const Services = () => {
  return (
    <>
      <div className="flex flex-col">
        <Features />
        <div className="flex justify-center mt-8">
          <DemoButton
            className="mt-0"
            label="Explore Our Platform"
            href="/products"
          />
        </div>
      </div>
    </>
  );
};
