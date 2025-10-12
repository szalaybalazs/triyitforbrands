import { FunctionComponent } from "react";

interface ipageProps {}

const page: FunctionComponent<ipageProps> = () => {
  return (
    <>
      <div
        className="bg-gray-400 h-[85vh] -mt-20 bg-cover"
        style={{
          backgroundImage: "url(/assets/community-placeholder.jpeg)",
        }}
      >
        <div className="w-full bg-black/40 h-full px-6 pt-20">
          <div className="max-w-screen-lg 2xl:max-w-screen-xl w-full mx-auto flex flex-col items-center justify-center text-center h-full">
            <span className="text-white font-semibold text-lg mb-2">
              1M Members
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white text-shadow-xl/20">
              The Triyit Community
            </h1>
            <p className="text-lg text-white font-semibold text-shadow-xl/10 max-w-screen-md">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
              expedita nam reiciendis dolor vel? Laudantium iusto ipsa dolor,
              sit dicta quibusdam facilis magni modi. Culpa, tempora quasi.
              Recusandae ducimus nisi iure eveniet?
            </p>
          </div>
        </div>
      </div>
      <div className="px-6">
        <div className="max-w-screen-lg 2xl:max-w-screen-xl w-full mx-auto flex items-center">
          <div className="flex flex-col items-center flex-1 py-20">
            <strong className="text-2xl md:text-4xl font-bold text-navy">
              1M+
            </strong>
            <span className="text-lg font-medium text-navy">
              Active Members
            </span>
          </div>
          <div className="h-full w-px bg-slate-200 min-h-32"></div>
          <div className="flex flex-col items-center flex-1 py-20">
            <strong className="text-2xl md:text-4xl font-bold text-navy">
              5.0+
            </strong>
            <span className="text-lg font-medium text-navy">
              Trustpilot Score
            </span>
          </div>
          <div className="h-full w-px bg-slate-200 min-h-32"></div>
          <div className="flex flex-col items-center flex-1 py-20">
            <strong className="text-2xl md:text-4xl font-bold text-navy">
              2B+
            </strong>
            <span className="text-lg font-medium text-navy">Data Points</span>
          </div>
          <div className="h-full w-px bg-slate-200 min-h-32"></div>
          <div className="flex flex-col items-center flex-1 py-20">
            <strong className="text-2xl md:text-4xl font-bold text-navy">
              95%+
            </strong>
            <span className="text-lg font-medium text-navy">Nat Rep</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
