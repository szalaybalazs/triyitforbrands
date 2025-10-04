import { FunctionComponent } from "react";

interface iBentoProps {}

const Bento: FunctionComponent<iBentoProps> = () => {
  return (
    <div className="flex flex-col items-center px-6 mt-16 pb-6 max-w-screen-lg 2xl:max-w-screen-2xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-black text-navy text-center">
        What makes Triyit different?
      </h2>
      <p className="text-navy font-medium mt-2 text-center">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
      </p>
      <div className="w-full flex flex-col sm:grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        <div className="flex min-h-80 border border-slate-200/30 shadow-xl/2 flex-col rounded-lg bg-slate-100 p-1 sm:col-span-2"></div>
        <div className="flex min-h-80 border border-slate-200/30 shadow-xl/2 flex-col rounded-lg bg-slate-100 p-1 sm:row-span-2"></div>
        <div className="flex min-h-80 border border-slate-200/30 shadow-xl/2 flex-col rounded-lg bg-slate-100 p-1"></div>
        <div className="flex min-h-80 border border-slate-200/30 shadow-xl/2 flex-col rounded-lg bg-slate-100 p-1"></div>
      </div>
    </div>
  );
};

export default Bento;
