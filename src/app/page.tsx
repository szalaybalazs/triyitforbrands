import { Metadata } from "next";
import Brands from "./Brands";
import Globe from "./Globe";
import Hero from "./Hero";
import Resources from "./Resources";
import Section from "./Section";
import Segments from "./Segments";
import { Services } from "./Services";
import Snapshot from "./Snapshot";
import Solutions from "./Solutions";
import { Spinner } from "./Spinner";
import Testimonials from "./Testimonials";

export const metadata: Metadata = {
  title: "Data Driven In-home Sampling - Triyit for Brands",
  description:
    "Trial, awareness, content, insights and new customers – delivered quickly, safely and cost effectively.",
  openGraph: {
    images: [
      "http://www.triyitforbrands.com/wp-content/uploads/2020/11/New-header-image-for-homepage2-1.png",
    ],
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Brands />
      <Section
        title="Connect with consumers like never before"
        // subtitle="Engage"
        description="Brands need consumer engagement to fuel growth, whether it's about driving sales, spreading word of mouth awareness, gathering data insights or collecting user generated content. Triyit for brands is the all-in-one platform for physical and digital consumer engagement."
        image={<Spinner />}
        reverse
      />
      <Globe />
      <div className="h-16"></div>
      <Services />
      <div className="h-16"></div>
      <Testimonials />

      <Segments />
      <div className="h-12"></div>
      <Solutions />
      <div className="h-16"></div>
      {/* <Bento />
      <div className="h-16"></div> */}
      <Snapshot />
      <div className="h-16"></div>
      <Resources />
    </>
  );
}
