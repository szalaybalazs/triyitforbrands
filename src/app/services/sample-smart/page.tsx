import { Check } from "@mynaui/icons-react";
import Image from "next/image";
import type { FunctionComponent } from "react";
import Brands from "@/app/Brands";
import FloatingImage, {
  type FloaterImage,
} from "@/app/components/FloatingImage";
import DemoButton from "@/app/DemoButton";
import DemoPopup from "@/app/DemoPopup";
import Faq from "@/app/Faq";
import SampleSmart from "@/app/logos/SampleSmart";
import Resources from "@/app/Resources";
import Section from "@/app/Section";
import { Bars } from "./Bars";
import Hero from "./Hero";
import { Objectives } from "./Objectives";
import Perks from "./Perks";
import { Pilot } from "./Pilot";
import { ProfileList } from "./ProfileList";
import Solutions from "./Solutions";
import { TestimonialBlock } from "./TestimonialBlock";
import Timeline from "./Timeline";
import { Types } from "./Types";

type iPageProps = {};

//todo

// use the pictures from /asset/samplesmart/community
//Have only 3 profiles show at a time. Go 100% match, 90% match, 80%match for now (alex may change, these are my thoughts)
//
// I have numbered the headshot image 1-8. I have detailed the names and labels to use below:
//
//
//
// consumer profile headshot 1:
// Gavin Pearce, 61
// Southhampton
// ABC1, 50+ y/o, Male, Waitrose Shopper, Likes Cycling, Drinks Alcohol,
//
//
// consumer profile headshot 2:
// Caroline Donald, 65
// Stirling
// ABC1, 50+ y/o, Female, Sainsbury’s Shopper, Cat Owner, Enjoys Cooking
//
//
// consumer profile headshot 3:
// Matt Kincaid, 47
// Belfast
// ABC1, Gen X, Male, Booths Shopper, Vegetarian, Foodie
//
//
// consumer profile headshot 4:
// Stuart Davies, 39
// Cardiff
// C2DE, Male, Tesco Shopper, Dog Owner, Cinema Lover, Dairy Intolerant
//
//
// consumer profile headshot 5:
// Samantha Riley, 27
// Hull
// C2DE, Female, Aldi Shopper, Gluten-free, Cat Owner, Health conscious
//
//
// consumer profile headshot 6:
// Max Walker, 21
// London
// C2DE, Male, Lidl Shopper, Gym lover, Student, Alcohol-free
//
//
//
//
// consumer profile headshot 7:
// Susan Hall, 44
// Manchester
// C2DE, Female, Asda Shopper, Stay at home mum, Dog Owner, Gardener
//
//
// consumer profile headshot 8:
// Danielle Mackenzie, 22
// Glasgow
// C2DE, Female, Gen Z, Student, Vegan, Loves reading
const floaterImages: FloaterImage[] = [
  {
    asset: "/assets/samplesmart/floating/engagement-bubble.png",
    offset: "125px",
    duration: 87,
    delay: 0.1,
  },
  {
    asset: "/assets/samplesmart/floating/results-bubble.png",
    offset: "140px",
    duration: 78,
    delay: 0.32,
  },
  {
    asset: "/assets/samplesmart/floating/waste-bubble.png",
    offset: "160px",
    duration: 92,
    delay: 0.8,
  },
  {
    asset: "/assets/samplesmart/floating/targeting-bubble.png",
    offset: "190px",
    duration: 84,
    delay: 0.6,
    isBehind: true,
  },
];

const page: FunctionComponent<iPageProps> = () => {
  return (
    <>
      <Hero />
      <div className="h-24"></div>
      <Solutions />
      <Section
        title={
          <>
            Sampling was broken...
            <br />
            So, we fixed it
          </>
        }
        description="Reach-focused, volume sampling options are everywhere, and it seems like the right thing to do - until you’re asked to present results and show ROI. Measuring success on the volume of samples sent out, won’t cut it in 2025. Brands want real data, and real results!"
        image={
          <FloatingImage
            mainImage={"/assets/samplesmart/floating/thinking-negative-guy.png"}
            floaterImages={floaterImages}
            floaterScale={1}
          />
        }
      />
      <Section
        title="Results-focussed sampling with guaranteed results"
        badge="Physical Engagement"
        badgeInSubtitleLine
        subtitle={
          <span className="flex items-center gap-2 mb-2">
            <SampleSmart className="h-12" />
          </span>
        }
        description="lorem ipsum dolor sit amet consectetur adipisicing elit. Eius temporibus eaque nihil. lorem ipsum dolor sit amet consectetur adipisicing elit. Eius temporibus eaque nihil. lorem ipsum dolor sit amet consectetur adipisicing "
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
      <Brands />
      <div className="h-32"></div>
      <Bars />
      <div className="h-32"></div>
      <Timeline />
      <div className="h-32"></div>
      <Section
        title="Hyper-target your ideal audience"
        description="Powered by a community of over 1,000,000 UK consumers each with a detailed personal profile to enable hyper-targeting"
        image={<ProfileList />}
      />
      <div className="h-32"></div>
      <Objectives />
      <div className="h-32"></div>
      <Section
        title="Send us your stock + share brand assets for supporting artwork"
        reverse
        description="Let our expert teams do all the heavy lifting for you! Just arrange the stock delivery then a share your logo"
        image={
          <Image
            src="/assets/samplesmart/stock.png"
            alt="Sample Smart"
            width={1000}
            height={1000}
            className="w-full h-full object-contain ml-auto md:max-w-[calc(35vw)]"
          />
        }
      />
      <Section
        title="Measure success with performance reporting"
        description="Sample Smart provides campaign and product performance reporting - as standard. Choose from a quick top-line view or detailed custom data and insight reports with fully interactive charts and segmentation filters."
        cta={
          <div className="grid grid-cols-2 gap-2 mt-8 font-medium text-slate-700">
            <div className="flex items-center gap-1">
              <Check className="size-6 stroke-2 text-emerald-500" />
              Custom questions
            </div>
            <div className="flex items-center gap-1">
              <Check className="size-6 stroke-2 text-emerald-500" />
              Deep segmentation
            </div>
            <div className="flex items-center gap-1">
              <Check className="size-6 stroke-2 text-emerald-500" />
              Qualitative data
            </div>
            <div className="flex items-center gap-1">
              <Check className="size-6 stroke-2 text-emerald-500" />
              Interactive charts
            </div>
            <div className="flex items-center gap-1">
              <Check className="size-6 stroke-2 text-emerald-500" />
              Bespoke insights
            </div>
            <div className="flex items-center gap-1">
              <Check className="size-6 stroke-2 text-emerald-500" />
              Custom filters
            </div>
            <div className="flex items-center gap-1">
              <Check className="size-6 stroke-2 text-emerald-500" />
              Quantitative data
            </div>
            <div className="flex items-center gap-1">
              <Check className="size-6 stroke-2 text-emerald-500" />
              ROI reporting
            </div>
          </div>
        }
        image={
          <div className="relative w-full h-full flex items-center justify-center mr-auto md:max-w-[calc(35vw)]">
            <Image
              src="/assets/samplesmart/performance/performance-2.png"
              alt="Performance Reporting Main"
              width={1000}
              height={1000}
              className="w-full h-full object-contain"
            />
            <Image
              src="/assets/samplesmart/performance/performance-1.png"
              alt="Performance Reporting Detail"
              width={1000}
              height={1000}
              className="absolute -top-4 -right-4 scale-50 md:scale-40 w-full h-full object-contain z-10 drop-shadow-2xl"
            />
          </div>
        }
      />
      <div className="h-32"></div>
      <TestimonialBlock />
      <Types />
      <div className="h-32"></div>
      <Perks />
      <div className="h-32"></div>
      <Pilot />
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
      <DemoPopup label="25% OFF Pilot Trial" />
    </>
  );
};

export default page;
