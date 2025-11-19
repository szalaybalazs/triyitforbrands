export const Bars = () => {
  return (
    <div className="px-6 overflow-hidden">
      <div className="w-full h-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto z-0 relative">
        <div className="flex flex-col items-center gap-2 w-full flex-1 text-center h-full justify-center">
          <h2 className="text-2xl md:text-4xl 2xl:text-5xl font-bold text-navy mt-2 text-center">
            Sample Smart flips sampling upside down
          </h2>
          <div className="w-full relative flex mt-24">
            <div className="top-40 md:top-60 left-0 right-0 absolute z-10 flex items-center justify-center bg-slate-200 -translate-y-0.5 h-1"></div>
            <div className="flex-col flex items-center flex-1">
              <div className="w-full h-80 md:h-120 flex flex-col items-center">
                <div className="flex-1 w-8 sm:w-12 md:w-16 bg-linear-165 from-brand to-pink rounded-t-lg"></div>
                <div className="flex-1 w-8 sm:w-12 md:w-16 bg-slate-50 rounded-b-lg border-3 border-t-0 border-slate-200/70 border-dashed"></div>
              </div>
              <span className="text-navy text-xs sm:text-sm pt-4 font-semibold">
                Targetting
              </span>
            </div>
            <div className="flex-col flex items-center flex-1">
              <div className="w-full h-80 md:h-120 flex flex-col items-center">
                <div className="flex-1 w-8 sm:w-12 md:w-16 bg-slate-50 rounded-t-lg border-3 border-b-0 border-slate-200/70 border-dashed"></div>
                <div className="flex-1 w-8 sm:w-12 md:w-16 bg-linear-5 from-brand to-pink rounded-b-lg"></div>
              </div>
              <span className="text-navy text-xs sm:text-sm pt-4 font-semibold">
                Waste
              </span>
            </div>
            <div className="flex-col flex items-center flex-1">
              <div className="w-full h-80 md:h-120 flex flex-col items-center">
                <div className="flex-1 w-8 sm:w-12 md:w-16 bg-linear-165 from-brand to-pink rounded-t-lg "></div>
                <div className="flex-1 w-8 sm:w-12 md:w-16 bg-slate-50 rounded-b-lg border-3 border-t-0 border-slate-200/70 border-dashed"></div>
              </div>
              <span className="text-navy text-xs sm:text-sm pt-4 font-semibold">
                Engagement
              </span>
            </div>
            <div className="flex-col flex items-center flex-1">
              <div className="w-full h-80 md:h-120 flex flex-col items-center">
                <div className="flex-1 w-8 sm:w-12 md:w-16 bg-slate-50 rounded-t-lg border-3 border-b-0 border-slate-200/70 border-dashed"></div>
                <div className="flex-1 w-8 sm:w-12 md:w-16 bg-linear-5 from-brand to-pink rounded-b-lg"></div>
              </div>
              <span className="text-navy text-xs sm:text-sm pt-4 font-semibold">
                Measurable Results
              </span>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8 justify-center mt-8">
            <div className="text-white text-sm font-semibold bg-linear-165 from-brand to-pink rounded-full px-4 py-1.5">
              Performance Sampling
            </div>
            <div className="text-navy text-sm font-semibold border-2 border-slate-200 rounded-full border-dashed px-4 py-1.5">
              Volumne Sampling
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
