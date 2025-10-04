import { SampleSmart } from "@/app/components/icons";
import {
  Cart,
  ChartLineSolid,
  TableSolid,
  TargetSolid,
} from "@mynaui/icons-react";
import { FunctionComponent } from "react";
import Banner from "../Banner";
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
    </>
  );
};

export default page;
