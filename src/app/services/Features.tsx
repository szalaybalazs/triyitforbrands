import React, { FunctionComponent } from "react";

interface iFeaturesProps {
  features: {
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];
}

const Features: FunctionComponent<iFeaturesProps> = ({ features }) => {
  return (
    <div className="px-6 pt-12 pb-16">
      <div className="w-full max-w-screen-lg 2xl:max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-y-8 gap-4 xl:gap-8">
          {features.map((feature) => (
            <div key={feature.title}>
              <div className="[&>svg]:size-6 [&>svg]:text-brand">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-lg mt-3">{feature.title}</h3>
              <p className="text-sm text-navy/70 font-medium mt-1 md:mt-2">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
