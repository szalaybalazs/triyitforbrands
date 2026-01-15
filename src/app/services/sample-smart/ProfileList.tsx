"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/app/cn";

const profiles = [
  {
    name: "Gavin Pearce",
    age: 61,
    avatar: "/assets/samplesmart/community/consumer profile headshot 1.png",
    city: "Southhampton",
    country: "UK",
    features: [
      "ABC1",
      "50+ y/o",
      "Male",
      "Waitrose Shopper",
      "Likes Cycling",
      "Drinks Alcohol",
    ],
    chart: {
      percent: 100,
      color: "#34C759",
    },
  },
  {
    name: "Caroline Donald",
    age: 65,
    avatar: "/assets/samplesmart/community/consumer profile headshot 2.png",
    city: "Stirling",
    country: "UK",
    features: [
      "ABC1",
      "50+ y/o",
      "Female",
      "Sainsbury’s Shopper",
      "Cat Owner",
      "Enjoys Cooking",
    ],
    chart: {
      percent: 94,
      color: "#34C759",
    },
  },
  {
    name: "Matt Kincaid",
    age: 47,
    avatar: "/assets/samplesmart/community/consumer profile headshot 3.png",
    city: "Belfast",
    country: "UK",
    features: [
      "ABC1",
      "Gen X",
      "Male",
      "Booths Shopper",
      "Vegetarian",
      "Foodie",
    ],
    chart: {
      percent: 92,
      color: "#A7E45A",
    },
  },
  {
    name: "Stuart Davies",
    age: 39,
    avatar: "/assets/samplesmart/community/consumer profile headshot 4.png",
    city: "Cardiff",
    country: "UK",
    features: [
      "C2DE",
      "Male",
      "Tesco Shopper",
      "Dog Owner",
      "Cinema Lover",
      "Dairy Intolerant",
    ],
    chart: {
      percent: 88,
      color: "#A7E45A",
    },
  },
  {
    name: "Samantha Riley",
    age: 27,
    avatar: "/assets/samplesmart/community/consumer profile headshot 5.png",
    city: "Hull",
    country: "UK",
    features: [
      "C2DE",
      "Female",
      "Aldi Shopper",
      "Gluten-free",
      "Cat Owner",
      "Health conscious",
    ],
    chart: {
      percent: 86,
      color: "#FFD60A",
    },
  },
  {
    name: "Max Walker",
    age: 21,
    avatar: "/assets/samplesmart/community/consumer profile headshot 6.png",
    city: "London",
    country: "UK",
    features: [
      "C2DE",
      "Male",
      "Lidl Shopper",
      "Gym lover",
      "Student",
      "Alcohol-free",
    ],
    chart: {
      percent: 80,
      color: "#FFD60A",
    },
  },
  {
    name: "Susan Hall",
    age: 44,
    avatar: "/assets/samplesmart/community/consumer profile headshot 7.png",
    city: "Manchester",
    country: "UK",
    features: [
      "C2DE",
      "Female",
      "Asda Shopper",
      "Stay at home mum",
      "Dog Owner",
      "Gardener",
    ],
    chart: {
      percent: 74,
      color: "#FF9F0A",
    },
  },
  {
    name: "Danielle Mackenzie",
    age: 22,
    avatar: "/assets/samplesmart/community/consumer profile headshot 8.png",
    city: "Glasgow",
    country: "UK",
    features: ["C2DE", "Female", "Gen Z", "Student", "Vegan", "Loves reading"],
    chart: {
      percent: 65,
      color: "#FF9500",
    },
  },
];

export const ProfileList = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % profiles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full md:pr-6 overflow-hidden flex flex-col justify-center relative min-h-[400px]">
      <div className="relative w-full h-[400px] flex items-center justify-center">
        {profiles.map((profile, i) => {
          // Determine position relative to current index
          // We need to handle the cyclic nature to find the shortest distance
          let diff = i - index;
          if (diff > profiles.length / 2) diff -= profiles.length;
          if (diff < -profiles.length / 2) diff += profiles.length;

          // Only render if within the visible range (or slightly outside for smooth exit animations if we were doing css transitions on all, but strict filtering is easier for now)
          // To keep it simple and allow smooth CSS transitions, we'll render all but style them based on distance.
          // For a true "rolling" effect with 8 items, rendering all absolute is fine.

          const isActive = i === index;
          const isVisible = Math.abs(diff) <= 1; // Show current, prev, next

          // Calculate styles based on 'diff'
          // 0 -> center, scale 1, opacity 1, z-index 10
          // -1 -> top, scale 0.9, opacity 0.5, z-index 5
          // +1 -> bottom, scale 0.9, opacity 0.5, z-index 5
          // others -> hidden/far away

          const yOffset = diff * 120; // 120px spacing
          const scale = 1 - Math.abs(diff) * 0.1;
          const opacity = 1 - Math.abs(diff) * 0.5;
          const zIndex = 10 - Math.abs(diff);

          if (!isVisible) return null;

          const r = 14;
          const circumference = 2 * Math.PI * r;
          const percent = profile.chart?.percent || 0;
          const dash = (percent / 100) * circumference;

          return (
            <div
              key={profile.name}
              className={cn(
                "absolute transition-all duration-700 ease-in-out w-full max-w-160",
                "bg-white border border-slate-200/40 shadow-lg/5 rounded-xl p-4 flex items-center justify-between gap-4",
              )}
              style={{
                transform: `translateY(${yOffset}px) scale(${scale})`,
                opacity: opacity,
                zIndex: zIndex,
                // Hide items that are transitioning out of the "visible" window if needed,
                // but relying on opacity handles the look well.
                pointerEvents: isActive ? "auto" : "none",
              }}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    width={100}
                    height={100}
                    className="size-12 rounded-full object-cover shrink-0"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="text-navy font-medium truncate">
                      {profile.name}{" "}
                      <span className="opacity-40 text-sm ml-1">
                        {profile.age}
                      </span>
                    </span>
                    <div className="flex items-center gap-1">
                      {/** biome-ignore lint/performance/noImgElement: <explanation> */}
                      <img
                        src="https://www.svgrepo.com/show/401788/flag-for-united-kingdom.svg"
                        alt={profile.country}
                        className="size-3 rounded-full object-cover"
                      />
                      <span className="text-navy/70 text-xs font-medium truncate">
                        {profile.city}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  {profile.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-navy text-xs font-medium bg-slate-100 rounded-full px-2 py-0.5 whitespace-nowrap"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              <div className="shrink-0">
                <svg className="size-20 md:size-24" viewBox="0 0 36 36">
                  <title>
                    {profile.name} - {profile.chart?.percent || 0}%
                  </title>
                  <circle
                    cx="50%"
                    cy="50%"
                    r={r}
                    fill="none"
                    stroke="#eee"
                    strokeWidth="3"
                  />
                  <circle
                    cx="50%"
                    cy="50%"
                    r={r}
                    fill="none"
                    stroke={profile.chart?.color || "#007AFF"}
                    strokeWidth="6"
                    strokeDasharray={`${dash} ${circumference}`}
                    transform="rotate(-90 18 18)"
                    strokeLinecap="round"
                    className="transition-[stroke-dasharray] duration-1000 ease-out"
                  />
                  <text
                    x="18"
                    y="20.35"
                    className="fill-navy text-[8px] font-bold"
                    textAnchor="middle"
                  >
                    {profile.chart?.percent || 0}%
                  </text>
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
