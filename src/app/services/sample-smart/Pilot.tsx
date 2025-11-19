import EmailButton from "@/app/EmailButton";
import PilotBadge from "@/app/logos/Pilot";
import Image from "next/image";

export const Pilot = () => {
  return (
    <div className="px-6 overflow-hidden">
      <div className="w-full h-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto z-0 relative">
        <div className="flex flex-col items-center gap-2 w-full flex-1 text-center h-full justify-center">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex flex-col items-start justify-start">
              <PilotBadge className="h-56 md:h-64" />

              <EmailButton className="mt-8" href="/contact" />
            </div>
            <div className="hidden md:block">
              <Image
                src="/assets/samplesmart/girl.png"
                alt="Amelia"
                width={1000}
                height={1000}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
