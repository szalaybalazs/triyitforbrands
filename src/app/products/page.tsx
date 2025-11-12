import Image from "next/image";
import {
  BrandTracker,
  Ihut,
  SampleSmart,
  ValidateNow,
} from "../components/icons";
import DemoBanner from "../DemoBanner";
import Hero from "../Hero";
import Resources from "../Resources";
import Section from "../Section";
import Solutions from "../Solutions";
import Testimonials from "../Testimonials";
import { HeroImage } from "./HeroImage";

export const page = () => {
  return (
    <>
      <Hero
        title="Powerful Technology built on a global community of real XXX"
        description="Effortlessly engage any target audience and XXX brand growth at speed, scale, and a fraction of the cost"
        image={<HeroImage />}
      />
      <Section
        title="Sample Smart"
        subtitle={
          <span className="flex items-center gap-2">
            <SampleSmart /> Performance Sampling
          </span>
        }
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius temporibus eaque nihil."
        reverse
        image={
          <Image
            src="/assets/products/samplesmart.png"
            alt="Sample Smart"
            width={1000}
            height={1000}
            className="w-full h-full object-contain ml-auto"
          />
        }
      />
      <Section
        title="Brand Tracker 360"
        subtitle={
          <span className="flex items-center gap-2">
            <BrandTracker /> Brand Tracker 360
          </span>
        }
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius temporibus eaque nihil."
        image={
          <Image
            src="/assets/products/brandtracker.png"
            alt="Sample Smart"
            width={1000}
            height={1000}
            className="w-full h-full object-contain mr-auto"
          />
        }
      />
      <Section
        title="Validate Now"
        subtitle={
          <span className="flex items-center gap-2">
            <ValidateNow /> Validate Now
          </span>
        }
        image={
          <Image
            src="/assets/products/validatenow.png"
            alt="Sample Smart"
            width={1000}
            height={1000}
            className="w-full h-full object-contain ml-auto"
          />
        }
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius temporibus eaque nihil."
        reverse
      />
      <Section
        title="Home Hub"
        subtitle={
          <span className="flex items-center gap-2">
            <Ihut /> Home Hub
          </span>
        }
        image={
          <Image
            src="/assets/products/homehub.png"
            alt="Sample Smart"
            width={1000}
            height={1000}
            className="w-full h-full object-contain mr-auto"
          />
        }
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius temporibus eaque nihil."
      />
      <Testimonials />
      <Solutions />
      <DemoBanner />
      <Resources />
    </>
  );
};

export default page;
