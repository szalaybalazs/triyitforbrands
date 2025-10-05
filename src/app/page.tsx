import { Metadata } from "next";
import Bento from "./Bento";
import Brands from "./Brands";
import Globe from "./Globe";
import Hero from "./Hero";
import Segments from "./Segments";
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
      <Bento />
      <Globe />
      <Segments />
      <Testimonials />
    </>
  );
}
