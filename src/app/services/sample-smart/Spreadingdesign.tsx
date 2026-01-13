import Image from "next/image";

const SpreadingDesign = () => {
  return (
    <div className="min-h-screen bg-white rounded-md flex flex-col items-center pt-12 px-4 mb-24">
      <h2 className="text-3xl md:text-4xl 2xl:text-5xl font-bold text-navy text-center">
        Get more back from sampling
      </h2>

      <div className="relative w-full max-w-screen-lg 2xl:max-w-screen-2xl mx-auto">
        {/*Arrows Layer*/}
        <div className="absolute inset-0 z-0 pointer-events-none hidden md:block">
          <svg className="w-full h-full">
            <defs>
              <marker
                id="arrowhead"
                markerWidth="5.2"
                markerHeight="6"
                refX="4.5"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 5.2 3, 0 6" fill="#cbd5e1" />
              </marker>
            </defs>
            <title>Arrows</title>
            {/* Center to Top Left (Win New Shoppers) */}
            <line
              x1="36%"
              y1="27%"
              x2="32%"
              y2="27%"
              stroke="#cbd5e1"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
            {/* Center to Top Right (Collect Content) */}
            <line
              x1="64%"
              y1="27%"
              x2="68%"
              y2="27%"
              stroke="#cbd5e1"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
            {/* Center to Bottom Left (Grow Awareness) */}
            <line
              x1="41.8%"
              y1="44.8%"
              x2="36%"
              y2="55%"
              stroke="#cbd5e1"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
            {/* Center to Bottom Center (Secure Retail Listings) */}
            {/*<line*/}
            {/*  x1="50%"*/}
            {/*  y1="49%"*/}
            {/*  x2="50%"*/}
            {/*  y2="59%"*/}
            {/*  stroke="#cbd5e1"*/}
            {/*  strokeWidth="2"*/}
            {/*  markerEnd="url(#arrowhead)"*/}
            {/*/>*/}
            {/* Center to Bottom Right (Gather Data & Insights) */}
            <line
              x1="59.2%"
              y1="44.8%"
              x2="64%"
              y2="55%"
              stroke="#cbd5e1"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
          </svg>
        </div>

        {/*cards*/}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-0 md:gap-y-0 items-center justify-items-center mt-4">
          {/* Top Left Card - Win New Shoppers */}
          <div className="w-full md:col-start-1 md:row-start-1 scale-90">
            <Image
              src="/assets/samplesmart/getmoreback/Win-New-Shoppers.png"
              alt="Win New Shoppers"
              width={1000}
              height={1000}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Top Right Card - Collect Content */}
          <div className="w-full md:col-start-3 md:row-start-1 scale-90">
            <Image
              src="/assets/samplesmart/getmoreback/Collect-Content.png"
              alt="Collect Content"
              width={1000}
              height={1000}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Centre card - Woman */}
          <div className="relative col-start-1 row-start-1 md:col-start-2 md:row-start-1 z-20 flex flex-col items-center">
            <Image
              src="/assets/samplesmart/getmoreback/woman-circle.png"
              alt="Woman"
              width={1000}
              height={1000}
              className="w-full h-full object-cover"
            />
            <div className="bg-white md:px-4 md:pb-2">
              <p className="text-navy font-bold text-center">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
          </div>

          {/* Bottom Left Card - Grow Awareness */}
          <div className="w-full md:mb-20 md:col-start-1 md:row-start-2 scale-90 md:translate-x-8">
            <Image
              src="/assets/samplesmart/getmoreback/Grow-Awareness.png"
              alt="Grow Awareness"
              width={1000}
              height={1000}
              className="w-full h-full object-cover"
            />
          </div>

          {/*  Bottom Center Card - Secure Retail Listings */}
          <div className="w-full md:col-start-2 md:row-start-2 scale-90">
            <Image
              src="/assets/samplesmart/getmoreback/Secure-Retail-Listings.png"
              alt="Secure Retail Listings"
              width={1000}
              height={1000}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom Right Card - Gather Data & Insights */}
          <div className="w-full md:mb-20 md:col-start-3 md:row-start-2 scale-90 md:-translate-x-8">
            <Image
              src="/assets/samplesmart/getmoreback/GatherDataInsights.png"
              alt="Gather Data Insights"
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
