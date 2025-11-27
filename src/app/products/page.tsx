import { Metadata } from "next";
import Image from "next/image";
import DemoBanner from "../DemoBanner";
import DemoButton from "../DemoButton";
import DemoPopup from "../DemoPopup";
import { Features } from "../Features";
import Hero from "../Hero";
import BrandTracker from "../logos/BrandTracker";
import Ihut from "../logos/Ihut";
import SampleSmart from "../logos/SampleSmart";
import ValidateNow from "../logos/ValidateNow";
import Resources from "../Resources";
import Section from "../Section";
import Segments from "../Segments";
import Solutions from "../Solutions";
import Testimonials from "../Testimonials";
import { HeroImage } from "./HeroImage";

export const metadata: Metadata = {
  title: "Our Platform - Triyit for Brands",
  description:
    "Effortlessly engage any target audience and XXX brand growth at speed, scale, and a fraction of the cost",
  openGraph: {
    images: [
      "http://www.triyitforbrands.com/wp-content/uploads/2020/11/New-header-image-for-homepage2-1.png",
    ],
  },
};

export const page = () => {
  return (
    <>
      <Hero
        title="Powerful Technology built on a global community of real humans"
        description="Effortlessly engage any target audience and XXX brand growth at speed, scale, and a fraction of the cost"
        image={<HeroImage />}
      />
      <Segments />
      <Section
        title="Sample Smart"
        badge="Physical Engagement"
        subtitle={
          <span className="flex items-center gap-2">
            <SampleSmart />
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
            className="w-full h-full object-contain ml-auto md:max-w-[calc(35vw)]"
          />
        }
        cta={
          <DemoButton
            className="mt-8"
            label="Explore Sample Smart"
            href="/services/sample-smart"
          />
        }
      />
      <Section
        badge="Digital Engagement"
        title="Brand Tracker 360"
        subtitle={
          <span className="flex items-center gap-2">
            <BrandTracker />
          </span>
        }
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius temporibus eaque nihil."
        image={
          <Image
            src="/assets/products/brandtracker.png"
            alt="Sample Smart"
            width={1000}
            height={1000}
            className="w-full h-full object-contain mr-auto  md:max-w-[calc(35vw)]"
          />
        }
        cta={
          <DemoButton
            className="mt-8"
            label="Explore Brand Tracker 360"
            href="/services/brand-tracker-360"
          />
        }
      />
      <Section
        title="Validate Now"
        badge="Digital Engagement"
        subtitle={
          <span className="flex items-center gap-2">
            <ValidateNow />
          </span>
        }
        image={
          <Image
            src="/assets/products/validatenow.png"
            alt="Sample Smart"
            width={1000}
            height={1000}
            className="w-full h-full object-contain ml-auto  md:max-w-[calc(35vw)]"
          />
        }
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius temporibus eaque nihil."
        reverse
        cta={
          <DemoButton
            className="mt-8"
            label="Explore Validate Now"
            href="/services/validate-now"
          />
        }
      />
      <Section
        title="Home Hub"
        badge="Physical Engagement"
        subtitle={
          <span className="flex items-center gap-2">
            <Ihut />
          </span>
        }
        image={
          <Image
            src="/assets/products/homehub.png"
            alt="Sample Smart"
            width={1000}
            height={1000}
            className="w-full h-full object-contain mr-auto  md:max-w-[calc(35vw)]"
          />
        }
        description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius temporibus eaque nihil."
        cta={
          <DemoButton
            className="mt-8"
            label="Explore Home Hub"
            href="/services/home-hub"
          />
        }
      />
      <div className="h-32"></div>
      <Features />
      <div className="h-32"></div>
      <Testimonials />
      <div className="h-32"></div>
      <Solutions />
      <div className="h-8"></div>
      <DemoBanner />
      <div className="h-32"></div>
      <Resources />
      <DemoPopup />
    </>
  );
};

export default page;
