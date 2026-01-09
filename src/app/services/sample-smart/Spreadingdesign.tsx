import Image from "next/image";

const SpreadingDesign = () => {
  return (
    <div className="min-h-screen bg-slate-100 rounded-md flex flex-col items-center pt-12 px-4 mb-24">
      <h2 className="text-3xl md:text-4xl 2xl:text-5xl font-bold text-navy text-center">
        Get more back from sampling
      </h2>

      <div className="relative w-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto">
        {/*cards*/}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-0 md:gap-y-0 items-center justify-items-center mt-4">
          {/* Top Left Card */}
          <div className="w-full md:col-start-1 md:row-start-1">
            <Image
              src="/assets/samplesmart/getmoreback/Win-New-Shoppers.png"
              alt="Win New Shoppers"
              width={1000}
              height={1000}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Top Right Card */}
          <div className="w-full md:col-start-3 md:row-start-1">
            <Image
              src="/assets/samplesmart/getmoreback/Grow-Awareness.png"
              alt="Grow Awareness"
              width={1000}
              height={1000}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Centre card */}
          <div className="relative col-start-1 row-start-1 md:col-start-2 md:row-start-1 z-20">
            <Image
              src="/assets/samplesmart/getmoreback/woman-circle.png"
              alt="Woman"
              width={1000}
              height={1000}
              className="w-full h-full object-cover hidden"
            />
            {/*Arrows*/}
            <svg
              className="absolute bg-red-400 top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none hidden md:block"
              style={{ zIndex: -1 }}
            >
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="7"
                  refX="10"
                  refY="3.5"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3.5, 0 7" fill="#cbd5e1" />
                </marker>
              </defs>
              {/* Center to Centre Left */}
              <title>Arrows</title>
              <line
                x1="43%"
                y1="25%"
                x2="32%"
                y2="25%"
                stroke="#cbd5e1"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              {/* Center to Centre Right */}
              <line
                x1="57%"
                y1="25%"
                x2="68%"
                y2="25%"
                stroke="#cbd5e1"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              {/* Center to Bottom Left */}
              <line
                x1="45%"
                y1="35%"
                x2="32%"
                y2="65%"
                stroke="#cbd5e1"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              {/* Center to Bottom Center */}
              <line
                x1="50%"
                y1="40%"
                x2="50%"
                y2="60%"
                stroke="#cbd5e1"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              {/* Center to Bottom Right */}
              <line
                x1="55%"
                y1="35%"
                x2="68%"
                y2="65%"
                stroke="#cbd5e1"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
            </svg>
          </div>

          {/* Bottom Left Card */}
          <div className="w-full md:mb-20 md:col-start-1 md:row-start-2">
            <Image
              src="/assets/samplesmart/getmoreback/GatherDataInsights.png"
              alt="Gather Data Insights"
              width={1000}
              height={1000}
              className="w-full h-full object-cover"
            />
          </div>

          {/*  Bottom Center Card */}
          <div className="w-full md:col-start-2 md:row-start-2">
            <Image
              src="/assets/samplesmart/getmoreback/Secure-Retail-Listings.png"
              alt="Secure Retail Listings"
              width={1000}
              height={1000}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom Right Card */}
          <div className="w-full md:mb-20 md:col-start-3 md:row-start-2">
            <Image
              src="/assets/samplesmart/getmoreback/Collect-Content.png"
              alt="Collect Content"
              width={1000}
              height={1000}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpreadingDesign;
