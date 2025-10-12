import { SampleSmart } from "@/app/components/icons";
import Faq from "@/app/Faq";
import Resources from "@/app/Resources";
import Segments from "@/app/Segments";
import {
  Cart,
  ChartLineSolid,
  TableSolid,
  TargetSolid,
} from "@mynaui/icons-react";
import { FunctionComponent } from "react";
import About from "../About";
import Banner from "../Banner";
import Comparison from "../Comparison";
import Features from "../Features";

interface ipageProps {}

const page: FunctionComponent<ipageProps> = () => {
  return (
    <>
      <Banner
        icon={<SampleSmart />}
        name="Sample Smart"
        title="Performance Sampling"
        description="Strategic product sampling that delivers measurable outcomes through data-driven targeting and consumer engagement"
      />
      <About />
      <Features
        features={[
          {
            title: "Targeted Sampling",
            description:
              "Hyper-targeted product sampling that guarantees results",
            icon: <TargetSolid />,
          },
          {
            title: "Data-Driven Insights",
            description:
              "Data-driven insights that help you make better decisions",
            icon: <ChartLineSolid />,
          },
          {
            title: "Consumer Engagement",
            description:
              "Consumer engagement that helps you build brand loyalty",
            icon: <Cart />,
          },
          {
            title: "Measurable Results",
            description: "Measurable results that help you track your progress",
            icon: <TableSolid />,
          },
        ]}
      />
      <div className="bg-slate-50 py-16">
        {/* <Section
          title="Powered by Triyit Portal"
          subtitle="Bespoke Engine"
          description="Custom name! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Esse ea incidunt adipisci alias amet dolorum explicabo excepturi ipsam commodi aliquam tenetur autem iusto hic debitis dolores expedita accusamus optio, architecto similique veritatis."
          image="/assets/platform-placeholder.png"
        />
        <Section
          title="Powered by Triyit Portal"
          subtitle="Bespoke Engine"
          description="Custom name! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Esse ea incidunt adipisci alias amet dolorum explicabo excepturi ipsam commodi aliquam tenetur autem iusto hic debitis dolores expedita accusamus optio, architecto similique veritatis."
          image="/assets/platform-placeholder.png"
          reverse
        /> */}
        <Segments />
      </div>
      <Features
        features={[
          {
            title: "Smart Audience Matching",
            description:
              "AI-powered targeting matches your products with consumers most likely to convert to long-term customers",
            icon: <TargetSolid />,
          },
          {
            title: "Digital Integration",
            description:
              "Seamlessly connect physical sampling with digital touchpoints for enhanced consumer engagement",
            icon: <ChartLineSolid />,
          },
          {
            title: "Sustainability Focus",
            description:
              "Minimize waste with precise distribution and eco-friendly sampling solutions",
            icon: <Cart />,
          },
          {
            title: "Compliance Management",
            description:
              "Ensure regulatory compliance and quality control throughout the sampling journey",
            icon: <TableSolid />,
          },
        ]}
      />
      <Comparison
        others={[
          "Lorem ipsum dolor sit amet.",
          "Lorem ipsum dolor sit amet.",
          "Lorem ipsum dolor sit amet.",
          "Lorem ipsum dolor sit amet.",
        ]}
        triyit={[
          "Lorem ipsum dolor sit amet.",
          "Lorem ipsum dolor sit amet.",
          "Lorem ipsum dolor sit amet.",
          "Lorem ipsum dolor sit amet.",
        ]}
      />
      <div className="h-24" />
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
      <div className="h-24" />
      <Resources />

      {/* <Pricing /> */}
    </>
  );
};

export default page;
