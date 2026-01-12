export const Bars = () => {
  return (
    <div className="px-6 md:px-12 overflow-hidden">
      <div className="w-full h-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto z-0 relative">
        <div className="flex flex-col items-center gap-2 w-full flex-1 text-center h-full justify-center">
          <h2 className="text-2xl md:text-4xl 2xl:text-5xl font-bold text-navy mt-2 text-center">
            Sample Smart flips sampling upside down
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8 justify-center mt-24">
            <div className="flex items-center gap-2 text-sm font-semibold bg-slate-100 rounded-full px-4 py-1.5">
              <span className="size-4 rounded-full bg-linear-165 from-brand to-pink" />
              Performance Sampling
            </div>

            <div className="flex items-center gap-2 text-navy text-sm font-semibold bg-slate-100 rounded-full px-4 py-1.5">
              <span className="size-4 rounded-full border border-navy border-dashed bg-white" />
              Volume Sampling
            </div>
          </div>

          <div className="w-full relative flex mt-8 pl-16 pr-6 md:pl-24 md:pr-12">
            {/*horizontal lines */}
            <span className="absolute left-2 md:left-8 top-[-10] text-navy text-xs sm:text-sm font-semibold">
              High
            </span>
            <span className="absolute left-2 md:left-8 top-77 md:top-117 text-navy text-xs sm:text-sm font-semibold">
              Low
            </span>
            <div className="top-0 md:top-0 left-14 md:left-22 right-0 absolute z-[-10] flex items-center justify-center bg-slate-200 -translate-y-0.5 h-0.5" />
            <div className="top-20 md:top-30 left-14 md:left-22 right-0 absolute z-[-10] flex items-center justify-center bg-slate-200 -translate-y-0.5 h-0.5" />
            <div className="top-40 md:top-60 left-14 md:left-22 right-0 absolute z-10 flex items-center justify-center bg-slate-200 -translate-y-0.5 h-1" />
            <div className="top-60 md:top-90 left-14 md:left-22 right-0 absolute z-[-10] flex items-center justify-center bg-slate-200 -translate-y-0.5 h-0.5" />
            <div className="top-80 md:top-120 left-14 md:left-22 right-0 absolute z-[-10] flex items-center justify-center bg-slate-200 -translate-y-0.5 h-0.5" />

            <div className="flex-col flex items-center flex-1">
              <div className="w-full h-80 md:h-120 flex flex-col items-center">
                <div className="flex-1 w-8 sm:w-12 md:w-16 bg-linear-165 from-brand to-pink rounded-t-lg"></div>
                <div className="flex-1 w-8 sm:w-12 md:w-16 bg-slate-50 rounded-b-lg border-3 border-t-0 border-slate-200/70 border-dashed"></div>
              </div>
              <span className="text-navy text-xs sm:text-sm pt-4 font-semibold">
                Targeting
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
                <div className="flex-1 w-8 sm:w-12 md:w-16 bg-linear-165 from-brand to-pink rounded-t-lg "></div>
                <div className="flex-1 w-8 sm:w-12 md:w-16 bg-slate-50 rounded-b-lg border-3 border-t-0 border-slate-200/70 border-dashed"></div>
              </div>
              <span className="text-navy text-xs sm:text-sm pt-4 font-semibold">
                Measurable Results
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
