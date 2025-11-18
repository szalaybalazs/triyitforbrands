import Brands from "@/app/Brands";
import Faq from "@/app/Faq";
import Resources from "@/app/Resources";
import Section from "@/app/Section";
import { SampleSmart } from "@/app/components/icons";
import Image from "next/image";
import { FunctionComponent } from "react";
import Hero from "./Hero";
import Perks from "./Perks";
import { ProfileList } from "./ProfileList";
import { TestimonialBlock } from "./TestimonialBlock";

interface ipageProps {}

const page: FunctionComponent<ipageProps> = () => {
  return (
    <>
      <Hero />
      <Section
        title="Sampling is broken..."
        description="Reach-focused, volume sampling options are everywhere, and it seems like the right thing to do - until you’re asked to present results and show ROI. Measuring success on the volume of samples sent out, won’t cut it in 2025. Brands want real data, and real results!"
        image={
          <Image
            src="/assets/products/samplesmart.png"
            alt="Sample Smart"
            width={1000}
            height={1000}
            className="w-full h-full object-contain ml-auto md:max-w-[calc(35vw)]"
          />
        }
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
            className="w-full h-full object-contain ml-auto md:max-w-[calc(35vw)]"
          />
        }
      />
      <Brands />
      <Section
        title="Community"
        description="Powered by a community of over 1,000,000 UK consumers 1,000,000 UK consumers each with a detailed personal profile to enable hyper-targeting"
        image={<ProfileList />}
      />
      <div className="h-32"></div>
      <TestimonialBlock />
      <div className="h-32"></div>
      <Perks />
      <div className="h-32"></div>

      <Faq
        title="FAQ"
        subtitle="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit quis, fugiat ullam, dolores repudiandae saepe amet ducimus inventore in at dolor perferendis, enim voluptatem?"
        entries={[
          {
            summary: "Lorem ipsum dolor sit amet.",
            content:
              "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit quis, fugiat ullam, dolores repudiandae saepe amet ducimus inventore in at dolor perferendis, enim voluptatem?",
          },
          {
            summary: "Lorem ipsum dolor sit amet.",
            content:
              "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit quis, fugiat ullam, dolores repudiandae saepe amet ducimus inventore in at dolor perferendis, enim voluptatem?",
          },
          {
            summary: "Lorem ipsum dolor sit amet.",
            content:
              "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit quis, fugiat ullam, dolores repudiandae saepe amet ducimus inventore in at dolor perferendis, enim voluptatem?",
          },
          {
            summary: "Lorem ipsum dolor sit amet.",
            content:
              "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit quis, fugiat ullam, dolores repudiandae saepe amet ducimus inventore in at dolor perferendis, enim voluptatem?",
          },
        ]}
      />
      <Resources />
    </>
  );
};

export default page;
