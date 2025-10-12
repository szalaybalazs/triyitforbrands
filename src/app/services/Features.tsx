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
              <div className="flex md:flex-col items-center gap-2 md:gap-3 md:items-start">
                <div className="[&>svg]:size-6 [&>svg]:text-brand [&>svg]:stroke-2 [&>svg]:md:size-8">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg md:mt-4">
                  {feature.title}
                </h3>
              </div>
              <p className="text-sm pl-8 md:pl-0 text-navy/70 font-medium mt-1">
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
