"use client";

import { FunctionComponent, useEffect, useRef, useState } from "react";
import { default as GlobeGL, GlobeMethods } from "react-globe.gl";
import DemoButton from "./DemoButton";

const OPACITY = 0.5;

const AIRPORTS = [
  {
    iata: "JFK",
    name: "John F. Kennedy Intl",
    city: "New York",
    country: "United States",
    lat: 40.6413,
    lng: -73.7781,
  },
  {
    iata: "LAX",
    name: "Los Angeles Intl",
    city: "Los Angeles",
    country: "United States",
    lat: 33.9416,
    lng: -118.4085,
  },
  {
    iata: "LHR",
    name: "Heathrow",
    city: "London",
    country: "United Kingdom",
    lat: 51.47,
    lng: -0.4543,
  },
  {
    iata: "CDG",
    name: "Charles de Gaulle",
    city: "Paris",
    country: "France",
    lat: 49.0097,
    lng: 2.5479,
  },
  {
    iata: "NRT",
    name: "Narita",
    city: "Tokyo",
    country: "Japan",
    lat: 35.7719,
    lng: 140.3929,
  },
  {
    iata: "GRU",
    name: "Guarulhos",
    city: "São Paulo",
    country: "Brazil",
    lat: -23.4356,
    lng: -46.4731,
  },
];

const byIata = Object.fromEntries(AIRPORTS.map((a) => [a.iata, a]));

const ROUTES = [
  { airline: "AA", srcIata: "JFK", dstIata: "LHR" },
  { airline: "DL", srcIata: "JFK", dstIata: "CDG" },
  { airline: "UA", srcIata: "LAX", dstIata: "NRT" },
  { airline: "LA", srcIata: "LAX", dstIata: "GRU" },
  { airline: "BA", srcIata: "LHR", dstIata: "JFK" },
].map((d) => ({
  ...d,
  srcAirport: byIata[d.srcIata],
  dstAirport: byIata[d.dstIata],
}));

interface iGlobeProps {}

const Globe: FunctionComponent<iGlobeProps> = () => {
  const globeEl = useRef<GlobeMethods | null>(null);
  const [airports, setAirports] = useState<typeof AIRPORTS>(AIRPORTS);
  const [routes, setRoutes] = useState<typeof ROUTES>(ROUTES);

  useEffect(() => {
    globeEl.current?.pointOfView({ lat: 39.6, lng: -98.5, altitude: 2 });
    console.log(globeEl.current);
    // Auto-rotate
    // globeEl.current.controls().autoRotate = true;
    // globeEl.current.controls().autoRotateSpeed = 1;
    globeEl.current!.controls().enableZoom = false;
    // globeEl.current.pointOfView({
    //   lat: 23.5,
    //   lng: 0,
    //   altitude: 2.5,
    // })
  }, []);

  return (
    <div className="max-w-screen-2xl lg:max-w-unset mx-auto px-6 mt-16 pb-6">
      <div className="w-full h-full relative">
        {/* <Image
          src="/assets/globe-placeholder.png"
          alt="globe"
          width={1000}
          height={1000}
          className="w-full h-full object-cover"
        /> */}
        <GlobeGL
          // @ts-ignore
          ref={globeEl}
          // width={1000}
          // height={1000}
          className="w-full h-full object-cover"
          globeImageUrl="//cdn.jsdelivr.net/npm/three-globe/example/img/earth-dark.jpg"
          bumpImageUrl="//cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png"
          // backgroundImageUrl="//cdn.jsdelivr.net/npm/three-globe/example/img/night-sky.png"
          backgroundColor="rgba(0, 0, 0, 0)"
          showAtmosphere={false}
          arcsData={routes}
          arcLabel={(d: any) => `${d.airline}: ${d.srcIata} → ${d.dstIata}`}
          arcStartLat={(d: any) => +d.srcAirport.lat}
          arcStartLng={(d: any) => +d.srcAirport.lng}
          arcEndLat={(d: any) => +d.dstAirport.lat}
          arcEndLng={(d: any) => +d.dstAirport.lng}
          arcDashLength={0.25}
          arcDashGap={1}
          arcDashInitialGap={() => Math.random()}
          arcDashAnimateTime={1000}
          arcColor={() => [
            `rgba(0, 255, 0, ${OPACITY})`,
            `rgba(255, 0, 0, ${OPACITY})`,
          ]}
          arcsTransitionDuration={0}
          pointsData={airports}
          pointColor={() => "orange"}
          pointAltitude={0}
          pointRadius={0.02}
          pointsMerge={true}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white pointer-events-none"></div>
      </div>
      <div className="flex flex-col items-center max-w-screen-lg lg:max-w-screen-2xl mx-auto -mt-24 relative z-10">
        <h2 className="text-2xl md:text-3xl font-bold text-navy text-center">
          Connect Globally
        </h2>
        <p className="text-navy font-medium mt-2 text-center max-w-96 mx-auto">
          Connect to users all over the world via{" "}
          <span className="font-semibold text-brand">
            Triyit Verified Partners
          </span>{" "}
          and our own network of experts.
        </p>
        <DemoButton className="mt-8" />
      </div>
    </div>
  );
};

export default Globe;
