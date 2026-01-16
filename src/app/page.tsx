import type { Metadata } from "next";
import FloatingImage, {
  type FloaterImage,
} from "@/app/components/FloatingImage";
import Brands from "./Brands";
import DemoBanner from "./DemoBanner";
import DemoPopup from "./DemoPopup";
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

const floaterImages: FloaterImage[] = [
  {
    asset: "/assets/hero/Review_Image.png",
    offset: "190px",
    duration: 87,
    delay: 0.65,
    scale: 1.2,
    top: "31%",
    left: "5%",
  },
  {
    asset: "/assets/hero/PurchaseIntent.png",
    offset: "230px",
    duration: 78,
    delay: 0.85,
    bottom: "22%",
    left: "19%",
  },
  {
    asset: "/assets/hero/ProductImage.png",
    offset: "230px",
    duration: 78,
    delay: 0.85,
    bottom: "25%",
    left: "8%",
    className: "scale-30 -rotate-20",
  },
  {
    asset: "/assets/hero/BasketAsset.png",
    offset: "230px",
    duration: 78,
    delay: 0.85,
    bottom: "7%",
    left: "10%",
  },
  {
    asset: "/assets/hero/SocialPostImage.png",
    offset: "180px",
    duration: 84,
    delay: 0.15,
    scale: 1.2,
    bottom: "40%",
    right: "0%",
  },
];

export default function Home() {
  return (
    <>
      <Hero
        title={
          <>
            A faster way to
            <br className="block lg:hidden" /> fuel brand growth
          </>
        }
        description="Our platform helps you effortlessly engage your target audience on
              a deeper level to win new shoppers, grow awareness, secure retail
              listings, gather data & insights and collect content."
        image={
          <FloatingImage
            mainImage={"/assets/hero/center.png"}
            floaterImages={floaterImages}
            imageClassName="lg:size-112"
            floaterClassName="h-auto w-32"
            floaterScale={1}
          />
        }
      />
      <Brands />
      <Section
        title="Connect with consumers like never before"
        // subtitle="Engage"
        description="Brands need consumer engagement to fuel growth, whether it's about driving sales, spreading word of mouth awareness, gathering data insights or collecting user generated content. Triyit for brands is the all-in-one platform for physical and digital consumer engagement."
        image={<Spinner />}
        reverse
        className="mb-[-40]"
      />
      <Globe />

      <div className="h-32"></div>
      <Services />
      <div className="h-32"></div>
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
      <DemoBanner src="/assets/home/readytoengage-circle.png" />
      <DemoPopup />
    </>
  );
}
