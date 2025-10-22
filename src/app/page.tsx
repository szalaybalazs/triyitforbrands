import { Metadata } from "next";
import Bento from "./Bento";
import Brands from "./Brands";
import Globe from "./Globe";
import Hero from "./Hero";
import Resources from "./Resources";
import Section from "./Section";
import Segments from "./Segments";
import Snapshot from "./Snapshot";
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
        title="Powered by Triyit Portal"
        subtitle="Bespoke Engine"
        description="Custom name! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Esse ea incidunt adipisci alias amet dolorum explicabo excepturi ipsam commodi aliquam tenetur autem iusto hic debitis dolores expedita accusamus optio, architecto similique veritatis."
        image="/assets/platform-placeholder.png"
        reverse
      />
      <Globe />
      <Section
        title="Powered by Triyit Portal"
        subtitle="Bespoke Engine"
        description="Custom name! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Esse ea incidunt adipisci alias amet dolorum explicabo excepturi ipsam commodi aliquam tenetur autem iusto hic debitis dolores expedita accusamus optio, architecto similique veritatis."
        image="/assets/platform-placeholder.png"
      />
      <div className="h-16"></div>
      <Testimonials />

      <Segments />
      <div className="h-12"></div>
      <Bento />
      <div className="h-16"></div>
      <Snapshot />
      <div className="h-16"></div>
      <Resources />
    </>
  );
}
