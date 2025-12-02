"use client";

import { type FunctionComponent, useCallback, useMemo, useState } from "react";
import Globe2, {
  latLngToAngles,
  type MarkerScreenPosition,
} from "./components/Globe2";
import DemoButton from "./DemoButton";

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
        {/*todo make this not move - just for testing purposes*/}
        {/* Make the demo card fixed on the screen and non-interactive so it doesn't move */}
        <div className="pointer-events-none z-40 w-[240px] md:w-[280px] bg-slate-100 backdrop-blur-sm rounded-2xl shadow-xl p-3 md:p-4">
          <div className="flex items-center">
            <div className="flex flex-col">
              {/* Avatar */}
              <div className="shrink-0 relative">
                <div className="size-14 md:size-16 rounded-full overflow-hidden shadow-md">
                  {/* Using public assets so paths are absolute */}
                  {/* Select a profile image based on id hash for variety */}
                  {/** biome-ignore lint/performance/noImgElement: <explanation> */}
                  <img
                    src={`/assets/globe/user-profile-circles-for-globe-assets-1.png`}
                    alt="profile"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* lorem ipsum */}
                <div className="mt-3 space-y-2 max-w-8">
                  <p className="text-sm mt-2 text-center">
                    Lorem ipsum dolor sit amet
                  </p>
                </div>
              </div>
            </div>

            {/* Right side: 2x2 icons grid */}
            <div className="flex-1 grid grid-cols-2 gap-0">
              {["female", "location", "catowner", "book"].map((icon) => (
                <div
                  key={icon}
                  // className="flex items-center justify-center rounded-full bg-[#e9eef5] size-10 md:size-11 shadow-inner"
                >
                  {/** biome-ignore lint/performance/noImgElement: <explanation> */}
                  <img
                    src={`/assets/globe/${icon}.svg`}
                    alt={icon}
                    className="w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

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
              <p>replace me</p>
            </div>
          ) : null,
        )}

        <div className="absolute inset-0 bg-[linear-gradient(to_top,white_10%,transparent_60%),radial-gradient(circle_at_bottom_center,white_10%,transparent_60%)] pointer-events-none" />
      </div>
      <div className="flex flex-col items-center max-w-screen-lg lg:max-w-screen-2xl mx-auto -mt-48 relative z-60">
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
