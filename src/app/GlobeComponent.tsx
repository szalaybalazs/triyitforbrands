"use client";

import { FunctionComponent, useEffect, useMemo, useRef } from "react";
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

  useEffect(() => {
    if (!globeEl.current) return;
    globeEl.current.pointOfView({ lat: 39.6, lng: -98.5, altitude: 2 });
    globeEl.current.controls().enableZoom = false;
  }, []);

  const pointsCombined = useMemo(
    () => [
      ...points.map((p) => ({ ...p, _kind: "land" })),
      ...airports.map((a) => ({ ...a, _kind: "airport" })),
    ],
    [points, airports]
  );

  const globeMaterial = new THREE.MeshPhongMaterial();
  globeMaterial.color = new THREE.Color(hexToRgba(GLOBE_COLOR, 1));
  globeMaterial.transparent = true;
  globeMaterial.opacity = 0.8;
  globeMaterial.depthTest = true;
  globeMaterial.depthWrite = true;

  return (
    <GlobeGL
      // @ts-ignore
      ref={globeEl}
      backgroundColor="rgba(0, 0, 0, 0)"
      globeMaterial={globeMaterial}
      showAtmosphere={true}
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
    />
  );
};

export default GlobeComponent;
