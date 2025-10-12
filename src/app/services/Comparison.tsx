import {
  CheckCircleSolid,
  CheckWavesSolid,
  XCircleSolid,
} from "@mynaui/icons-react";
import Image from "next/image";
import { FunctionComponent } from "react";

interface iComparisonProps {
  others: string[];
  triyit: string[];
}

const Comparison: FunctionComponent<iComparisonProps> = ({
  others,
  triyit,
}) => {
  return (
    <div className="px-6">
      <div className="flex flex-col items-center mt-24 pb-6 max-w-screen-lg 2xl:max-w-screen-xl mx-auto">
        <CheckWavesSolid className="size-12 md:size-24 mb-6 text-navy" />
        <h2 className="text-2xl md:text-3xl font-bold text-navy text-center">
          Why Choose Us?
        </h2>
        <p className="text-navy font-medium mt-2 text-center">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
          quos.
        </p>
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6 w-full mt-8 md:mt-12">
          <div className="bg-slate-50 text-slate-500 rounded-lg px-5 py-4 gap-2">
            <h3 className="text-slate-700 font-semibold mb-1 md:text-2xl">
              Others Providers
            </h3>
            <p className="text-sm font-medium text-slate-600 mb-4">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure
              voluptatum earum vel?
            </p>
            {others.map((l, i) => (
              <p
                key={`others-${i}`}
                className="items-center flex gap-1.5 mt-auto"
              >
                <XCircleSolid className="size-5 text-slate-400 flex-shrink-0 font-[450]" />
                {l}
              </p>
            ))}
          </div>
          <div className="bg-brand text-white rounded-lg px-5 py-4 gap-2 relative overflow-hidden">
            <h3 className="text-white font-bold mb-1 md:text-2xl">Triyit</h3>
            <p className="text-sm font-medium text-white/95 mb-4 ">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure
              voluptatum earum vel?
            </p>
            <Image
              alt="Triyit"
              width={280}
              height={280}
              src={"/assets/logo.png"}
              className="absolute -right-6 -bottom-6 opacity-30 mix-blend-color-dodge"
            />
            {triyit.map((l, i) => (
              <p
                key={`triyit-${i}`}
                className="items-center flex gap-1.5 font-[450] z-10 relative mt-auto"
              >
                <CheckCircleSolid className="size-5 text-white flex-shrink-0" />
                {l}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comparison;
