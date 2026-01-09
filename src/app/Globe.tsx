"use client";

import { type FunctionComponent, useCallback, useMemo, useState } from "react";
import { cn } from "@/app/cn";
import Globe2, {
  latLngToAngles,
  type MarkerScreenPosition,
} from "./components/Globe2";
import DemoButton from "./DemoButton";

const Globe: FunctionComponent = () => {
  const [markerPositions, setMarkerPositions] = useState<
    MarkerScreenPosition[]
  >([]);

  const userIcons = useMemo(
    () => [
      ["female", "location", "dogowner", "book"],
      ["male", "location", "likes", "catowner"],
      ["female", "location", "book", "money2"],
      ["male", "location", "gym", "money"],
    ],
    [],
  );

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
      {
        id: "reykjavik",
        ...latLngToAngles(64.1466, -21.9426),
        color: "#ffff00",
        label: "Reykjavík",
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
        {markerPositions.map((marker, index) => (
          <div
            key={marker.id}
            className={cn(
              "fixed pointer-events-none z-50 transition-opacity duration-1000",
              marker.visible ? "opacity-100" : "opacity-0",
            )}
            style={{
              left: `${marker.x}px`,
              top: `${marker.y}px`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div className="z-40 w-[280px] bg-slate-100 backdrop-blur-sm rounded-2xl shadow-xl p-4">
              <div className="flex">
                {/*avatar and lorem ipsum*/}
                <div className="flex flex-col w-[120px] items-center pt-3">
                  <div className="shrink-0 relative">
                    <div className="size-16 rounded-full overflow-hidden flex items-center">
                      {/** biome-ignore lint/performance/noImgElement: <explanation> */}
                      <img
                        src={`/assets/globe/user-profile-circles-for-globe-assets-${(index % 4) + 1}.png`}
                        alt="profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="max-w-16 p-2">
                      <p className="text-xs mt-2 text-center">Lorem ipsum</p>
                    </div>
                  </div>
                </div>

                {/* 2x2 icons layout*/}
                <div className="flex flex-wrap w-[160px] ">
                  {userIcons[index % 4].map((icon) => (
                    <div
                      key={icon}
                      className="w-1/2 flex items-center justify-center scale-130"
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
          </div>
        ))}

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
