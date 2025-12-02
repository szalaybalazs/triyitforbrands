"use client";

import { FunctionComponent, useCallback, useMemo, useState } from "react";
import DemoButton from "./DemoButton";
import Globe2, {
  latLngToAngles,
  type MarkerScreenPosition,
} from "./components/Globe2";

const Globe: FunctionComponent = () => {
  const [markerPositions, setMarkerPositions] = useState<
    MarkerScreenPosition[]
  >([]);

  // Memoize markers array to prevent recreation on every render
  const markers = useMemo(
    () => [
      {
        id: "nyc",
        ...latLngToAngles(40.7128, -74.006),
        color: "#ff0000",
        label: "New York",
      },
      {
        id: "london",
        ...latLngToAngles(51.5074, -0.1278),
        color: "#00ff00",
        label: "London",
      },
      {
        id: "tokyo",
        ...latLngToAngles(35.6762, 139.6503),
        color: "#0000ff",
        label: "Tokyo",
      },
    ],
    [],
  );

  // Memoize callback to prevent recreation
  const handleMarkersUpdate = useCallback(
    (positions: MarkerScreenPosition[]) => {
      setMarkerPositions(positions);
    },
    [],
  );

  return (
    <div className="max-w-screen-2xl lg:max-w-unset mx-auto px-6 mt-16 pb-6">
      <div className="w-full h-full relative overflow-hidden">
        <Globe2
          markers={markers}
          onMarkersUpdate={handleMarkersUpdate}
          visibilityThreshold={0.7}
        />

        {markerPositions.map((marker) =>
          marker.visible ? (
            <div
              key={marker.id}
              className="fixed pointer-events-none z-50"
              style={{
                left: `${marker.x}px`,
                top: `${marker.y}px`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg border border-gray-200">
                <p className="text-sm font-semibold text-navy whitespace-nowrap">
                  {marker.label}
                </p>
              </div>
            </div>
          ) : null,
        )}

        <div className="absolute inset-0 bg-[linear-gradient(to_top,white_10%,transparent_60%),radial-gradient(circle_at_bottom_center,white_10%,transparent_60%)] pointer-events-none" />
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
