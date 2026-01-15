import { StarSolid } from "@mynaui/icons-react";
import Image from "next/image";

export const TestimonialBlock = () => {
  return (
    <div className="px-6 overflow-hidden bg-slate-50">
      <div className="w-full h-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto z-0 relative">
        <div className="flex flex-col items-center gap-2 w-full flex-1 text-center h-full justify-center">
          <div className="grid md:grid-cols-2">
            <div className="">
              <Image
                src="/assets/samplesmart/testimonials/divinechoc/Testimonial.png"
                alt="Amelia"
                width={1000}
                height={1000}
                className="w-full h-full object-contain scale-110"
              />
            </div>
            <div className="flex flex-col items-center py-24">
              <Image
                src="/assets/samplesmart/testimonials/divinechoc/profile.png"
                alt="Amelia"
                width={1000}
                height={1000}
                className="size-46 object-cover rounded-full"
              />
              <div className="flex items-center gap-2 text-yellow-500 my-8">
                <StarSolid className="size-8" />
                <StarSolid className="size-8" />
                <StarSolid className="size-8" />
                <StarSolid className="size-8" />
                <StarSolid className="size-8" />
              </div>
              <span className="text-lg font-semibold text-navy">
                Lydia Stubbins
              </span>
              <span className="text-sm text-navy/70 font-medium">
                Marketing Director - Divine Chocolate
              </span>
              <Image
                src="/assets/testimonials/logos/divine.png"
                alt="Divine Chocolate"
                width={400}
                height={400}
                className="w-40 object-cover rounded-md my-8"
              />
              <p className="text-navy/70 font-medium px-4">
                “A real game changer for Divine Chocolate - amongst the best
                money I've ever spent!.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
