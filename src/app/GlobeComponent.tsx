"use client";

import { FunctionComponent, memo, useEffect, useMemo, useRef } from "react";
import { default as GlobeGL, GlobeMethods } from "react-globe.gl";
import * as THREE from "three";

const POINT_COLOR = "#eea562";
const GLOBE_COLOR = "#1f1a3d";

export interface Airport {
  iata: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

export interface Route {
  airline: string;
  srcIata: string;
  dstIata: string;
  srcAirport: Airport;
  dstAirport: Airport;
}

export interface Point {
  lat: number;
  lng: number;
  _kind: "land" | "airport";
  iata?: string;
}

const AIRPORT_COLORS: Record<string, string> = {
  JFK: "#ff6b6b",
  LAX: "#f7b801",
  LHR: "#2ec4b6",
  CDG: "#a29bfe",
  NRT: "#ff9770",
  GRU: "#6a4c93",
};

const colorForAirport = (iata: string) => AIRPORT_COLORS[iata];

function hexToRgba(hex: string, a: number) {
  const m = hex.replace("#", "");
  const r = parseInt(m.slice(0, 2), 16);
  const g = parseInt(m.slice(2, 4), 16);
  const b = parseInt(m.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

interface GlobeComponentProps {
  airports: Airport[];
  routes: Route[];
  points: Point[];
}

const GlobeComponent: FunctionComponent<GlobeComponentProps> = ({
  airports,
  routes,
  points,
}) => {
  const globeEl = useRef<GlobeMethods | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!globeEl.current) return;
    globeEl.current.pointOfView({ lat: 39.6, lng: -98.5, altitude: 2 });
    globeEl.current.controls().enableZoom = false;
  }, []);

  // Viewport detection using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          console.log("resuming animation");
          globeEl.current?.resumeAnimation();
        } else {
          console.log("pausing animation");
          globeEl.current?.pauseAnimation();
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the component is visible
        rootMargin: "50px", // Start animating slightly before fully in view
      },
    );

    observer.observe(containerRef.current!);

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  const pointsCombined = useMemo(
    () => [
      ...points.map((p) => ({ ...p, _kind: "land" })),
      ...airports.map((a) => ({ ...a, _kind: "airport" })),
    ],
    [points, airports],
  );

  const globeMaterial = new THREE.MeshPhongMaterial();
  globeMaterial.color = new THREE.Color(hexToRgba(GLOBE_COLOR, 1));
  globeMaterial.transparent = true;
  globeMaterial.opacity = 0.8;
  globeMaterial.depthTest = true;
  globeMaterial.depthWrite = true;

  return (
    <div
      ref={containerRef}
      className="w-full h-[66vw] overflow-hidden flex justify-center max-w-screen overflow-hidden"
    >
      <GlobeGL
        // @ts-ignore
        ref={globeEl}
        backgroundColor="rgba(0, 0, 0, 0)"
        globeMaterial={globeMaterial}
        showAtmosphere={true}
        atmosphereAltitude={0.2}
        animateIn={false}
        arcsData={routes}
        arcLabel={(d: any) => `${d.airline}: ${d.srcIata} → ${d.dstIata}`}
        arcStartLat={(d: any) => +d.srcAirport.lat}
        arcStartLng={(d: any) => +d.srcAirport.lng}
        arcEndLat={(d: any) => +d.dstAirport.lat}
        arcEndLng={(d: any) => +d.dstAirport.lng}
        arcStroke={0.5}
        arcDashLength={0.25}
        arcDashGap={1}
        arcDashInitialGap={() => Math.random()}
        arcDashAnimateTime={2000}
        width={window.innerWidth}
        height={window.innerWidth}
        arcColor={(d: any) => {
          const c = colorForAirport(d.dstIata);
          return [hexToRgba(c, 0.15), hexToRgba(c, 1)];
        }}
        arcsTransitionDuration={0}
        pointsData={pointsCombined}
        pointLat={(d: any) => d.lat}
        pointLng={(d: any) => d.lng}
        pointColor={(d: any) => POINT_COLOR}
        pointRadius={() => 0.225}
        pointAltitude={() => 0}
        pointsMerge={true}
        pointsTransitionDuration={0}
        pointResolution={5}
      />
    </div>
  );
};

export default memo(GlobeComponent);
