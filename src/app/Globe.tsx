"use client";

import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import DemoButton from "./DemoButton";
import type { Point } from "./GlobeComponent";
const GlobeComponent = dynamic(() => import("./GlobeComponent"), {
  ssr: false,
});

const AIRPORT_COLORS: Record<string, string> = {
  JFK: "#ff6b6b",
  LAX: "#f7b801",
  LHR: "#2ec4b6",
  CDG: "#a29bfe",
  NRT: "#ff9770",
  GRU: "#6a4c93",
};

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

const LAND_IMG_URL = "/earth.png";
// Create many candidate points on a sphere using Fibonacci spiral
const DOT_COUNT = 80000;
// Land detection threshold; higher -> fewer points (only bright/land pixels)
const THRESHOLD = 200; // 0..255; >THRESHOLD counts as land
// Small angular jitter (in degrees) to avoid rigid banding at boundaries

const ROUTES = Array.from({ length: 10 }).map(() => {
  const src = AIRPORTS[Math.floor(Math.random() * AIRPORTS.length)];
  let dst = AIRPORTS[Math.floor(Math.random() * AIRPORTS.length)];
  while (dst.iata === src.iata)
    dst = AIRPORTS[Math.floor(Math.random() * AIRPORTS.length)];

  return {
    airline: ["AA", "DL", "UA", "AF", "BA", "JL", "LA"][
      Math.floor(Math.random() * 7)
    ],
    srcIata: src.iata,
    dstIata: dst.iata,
    srcAirport: src,
    dstAirport: dst,
  };
});

interface iGlobeProps {}

const Globe: FunctionComponent<iGlobeProps> = () => {
  const [points, setPoints] = useState<Point[]>([]);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = LAND_IMG_URL;
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = img.width;
      c.height = img.height;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("Failed to get 2D context");
      ctx.drawImage(img, 0, 0);
      const { data } = ctx.getImageData(0, 0, c.width, c.height);

      const toIdx = (x: number, y: number) =>
        (Math.floor(y) * c.width + Math.floor(x)) * 4;
      const clamp = (v: number, min: number, max: number) =>
        Math.max(min, Math.min(max, v));

      const pts: Point[] = [];
      for (let i = DOT_COUNT; i >= 0; i--) {
        const phi = Math.acos(-1 + (2 * i) / DOT_COUNT);
        const theta = Math.sqrt(DOT_COUNT * Math.PI) * phi;

        // Convert to lat/lng in degrees
        const baseLat = 90 - (phi * 180) / Math.PI;
        const baseLng = (theta * 180) / Math.PI;

        // Normalize and add slight jitter
        let lat = baseLat;
        let lng = baseLng;
        lng = ((lng + 180) % 360) - 180;
        lat = clamp(lat, -90, 90);

        // Map to image coordinates
        const x = clamp(((lng + 180) / 360) * c.width, 0, c.width - 1);
        const y = clamp(((90 - lat) / 180) * c.height, 0, c.height - 1);
        const idx = toIdx(x, y);
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const v = (r + g + b) / 3;
        if (v > THRESHOLD) {
          pts.push({ lat, lng, _kind: "land" });
        }
      }

      setPoints(pts);
    };
  }, []);

  return (
    <div className="max-w-screen-2xl lg:max-w-unset mx-auto px-6 mt-16 pb-6">
      <div className="w-full h-full relative overflow-hidden">
        <div className="relative">
          <GlobeComponent airports={AIRPORTS} routes={ROUTES} points={points} />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,white_10%,transparent_60%),radial-gradient(circle_at_bottom_center,white_10%,transparent_60%)] pointer-events-none"></div>
      </div>
      <div className="flex flex-col items-center max-w-screen-lg lg:max-w-screen-2xl mx-auto -mt-48 relative z-10">
        <h2 className="text-2xl md:text-5xl 2xl:text-6xl font-bold text-navy mt-2 text-center">
          Engage on a global scale
        </h2>

        <div className="grid md:grid-cols-2 max-w-screen-md gap-4 mt-8">
          <div className="flex flex-col items-center">
            <h3 className="text-3xl md:text-4xl font-bold text-navy">
              1,000,000+
            </h3>
            <p className="text-navy font-medium mt-2 text-center max-w-96 mx-auto">
              Triyit consumers power the UK's highest rated digital community.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="text-3xl md:text-4xl font-bold text-navy">
              250,000,000
            </h3>
            <p className="text-navy font-medium mt-2 text-center max-w-96 mx-auto">
              Global consumer reach using{" "}
              <span className="font-semibold text-brand">
                Triyit Verified Partners
              </span>
              , connecting your brand with humans all over the world
            </p>
          </div>
        </div>

        <DemoButton className="mt-8" label="Our Community" />
      </div>
    </div>
  );
};

export default Globe;
