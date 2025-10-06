'use client';

import { FunctionComponent, useEffect, useMemo, useRef, useState } from "react";
import { default as GlobeGL, GlobeMethods } from 'react-globe.gl';
import * as THREE from 'three';
import DemoButton from "./DemoButton";

interface Airport {
  iata: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

interface Route {
  airline: string;
  srcIata: string;
  dstIata: string;
  srcAirport: Airport;
  dstAirport: Airport;
}

interface Point {
  lat: number;
  lng: number;
  _kind: 'land' | 'airport';
  iata?: string;
}

const AIRPORT_COLORS: Record<string, string> = {
  JFK: '#ff6b6b',
  LAX: '#f7b801',
  LHR: '#2ec4b6',
  CDG: '#a29bfe',
  NRT: '#ff9770',
  GRU: '#6a4c93'
};

const colorForAirport = (iata: string) =>
  AIRPORT_COLORS[iata];

const AIRPORTS = [
  { iata: 'JFK', name: 'John F. Kennedy Intl', city: 'New York', country: 'United States', lat: 40.6413, lng: -73.7781 },
  { iata: 'LAX', name: 'Los Angeles Intl', city: 'Los Angeles', country: 'United States', lat: 33.9416, lng: -118.4085 },
  { iata: 'LHR', name: 'Heathrow', city: 'London', country: 'United Kingdom', lat: 51.4700, lng: -0.4543 },
  { iata: 'CDG', name: 'Charles de Gaulle', city: 'Paris', country: 'France', lat: 49.0097, lng: 2.5479 },
  { iata: 'NRT', name: 'Narita', city: 'Tokyo', country: 'Japan', lat: 35.7719, lng: 140.3929 },
  { iata: 'GRU', name: 'Guarulhos', city: 'São Paulo', country: 'Brazil', lat: -23.4356, lng: -46.4731 }
];

function hexToRgba(hex: string, a: number) {
  const m = hex.replace('#','');
  const r = parseInt(m.slice(0,2),16);
  const g = parseInt(m.slice(2,4),16);
  const b = parseInt(m.slice(4,6),16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

const LAND_IMG_URL = '/earth.png';
  const STEP_PX = 3;          // sampling stride in source pixels (lower = denser)
  const JITTER_PX = 0.75;     // subpixel randomization for a more organic “blue-noise” look
  const THRESHOLD = 200;      // 0..255; >THRESHOLD counts as land

const byIata = Object.fromEntries(AIRPORTS.map(a => [a.iata, a]));

const ROUTES = Array.from({ length: 30 }).map(() => {
  const src = AIRPORTS[Math.floor(Math.random() * AIRPORTS.length)];
  let dst = AIRPORTS[Math.floor(Math.random() * AIRPORTS.length)];
  while (dst.iata === src.iata) dst = AIRPORTS[Math.floor(Math.random() * AIRPORTS.length)];

  return {
    airline: ['AA', 'DL', 'UA', 'AF', 'BA', 'JL', 'LA'][Math.floor(Math.random() * 7)],
    srcIata: src.iata,
    dstIata: dst.iata,
    srcAirport: src,
    dstAirport: dst,
  };
});

const globeMaterial = new THREE.MeshPhongMaterial();
globeMaterial.color = new THREE.Color('rgba(255, 119, 0, 0.8)');
globeMaterial.transparent = true;
globeMaterial.opacity = 0.8;
globeMaterial.depthTest = true;
globeMaterial.depthWrite = true;

interface iGlobeProps {}

const Globe: FunctionComponent<iGlobeProps> = () => {
  const globeEl = useRef<GlobeMethods | null>(null);
  const [airports, _setAirports] = useState<typeof AIRPORTS>(AIRPORTS);
  const [routes, _setRoutes] = useState<Route[]>(ROUTES);
  const [points, setPoints] = useState<Point[]>([]);

  useEffect(() => {
    if (!globeEl.current) return;
    globeEl.current.pointOfView({ lat: 39.6, lng: -98.5, altitude: 2 });
    console.log(globeEl.current);
    // Auto-rotate
    // globeEl.current.controls().autoRotate = true;
    // globeEl.current.controls().autoRotateSpeed = 1;
    globeEl.current.controls().enableZoom = false;
    // globeEl.current.pointOfView({
    //   lat: 23.5,
    //   lng: 0,
    //   altitude: 2.5,
    // })
  }, []);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = LAND_IMG_URL;
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      if (!ctx) throw new Error('Failed to get 2D context');
      ctx.drawImage(img, 0, 0);
      const { data } = ctx.getImageData(0, 0, c.width, c.height);

      console.log(img, c.width, c.height)

      const pts = [];
      for (let y = 0; y < c.height; y += STEP_PX) {
        for (let x = 0; x < c.width; x += STEP_PX) {
          const idx = (y * c.width + x) * 4;
          const r = data[idx], g = data[idx + 1], b = data[idx + 2];
          const v = (r + g + b) / 3;
          if (v > THRESHOLD) {
            const jx = (Math.random() - 0.5) * JITTER_PX;
            const jy = (Math.random() - 0.5) * JITTER_PX;
            const lon = ((x + jx) / c.width) * 360 - 180;
            const lat = 90 - ((y + jy) / c.height) * 180;
            pts.push({ lat, lng: lon });
          }
        }
      }

      setPoints(pts);
    };
  }, []);

  const pointsCombined = useMemo(() => [
    ...points.map(p => ({ ...p, _kind: 'land' })),
    ...airports.map(a => ({ ...a, _kind: 'airport' }))
  ], [points, airports]);

  return (
    <div className="max-w-screen-2xl lg:max-w-unset mx-auto px-6 mt-16 pb-6">
      <div className="w-full h-full relative overflow-hidden">
        <div className="relative" style={{ transform: 'translateY(40%)', height: '200%' }}>
          <GlobeGL
            // @ts-ignore
            ref={globeEl}
            // width={1000}
            // height={1000}
            className='w-full h-full object-cover'
            // globeImageUrl="//cdn.jsdelivr.net/npm/three-globe/example/img/earth-night.jpg"
            // globeImageUrl="//cdn.jsdelivr.net/npm/three-globe/example/img/earth-dark.jpg" 
            // bumpImageUrl="//cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png" 
            // backgroundImageUrl="//cdn.jsdelivr.net/npm/three-globe/example/img/night-sky.png"
            backgroundColor="rgba(0, 0, 0, 0)"
            globeMaterial={globeMaterial}
            showAtmosphere={false}
            animateIn={false}

            arcsData={routes}
            arcLabel={(d: any) => `${d.airline}: ${d.srcIata} → ${d.dstIata}`}
            arcStartLat={(d: any) => +d.srcAirport.lat}
            arcStartLng={(d: any) => +d.srcAirport.lng}
            arcEndLat={(d: any) => +d.dstAirport.lat}
            arcEndLng={(d: any) => +d.dstAirport.lng}
            arcStroke={1}
            arcDashLength={0.25}
            arcDashGap={1}
            arcDashInitialGap={() => Math.random()}
            arcDashAnimateTime={1000}
            arcColor={(d: any) => {
              const c = colorForAirport(d.dstIata);
              // faint at origin → strong at destination
              return [hexToRgba(c, 0.15), hexToRgba(c, 1)];
            }}
            arcsTransitionDuration={0}

            pointsData={pointsCombined}
            pointLat={(d: any) => d.lat}
            pointLng={(d: any) => d.lng}

            // styling per point
            pointColor={(d: any) => d._kind === 'airport' ? colorForAirport(d.iata) : '#1f1a3d'}
            pointRadius={(d: any) => d._kind === 'airport' ? 1 : 0.1}
            pointAltitude={(d: any) => d._kind === 'airport' ? 0 : 0.001}

            // perf/behavior
            pointsMerge={true}
            pointsTransitionDuration={0}
          />
        </div>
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
