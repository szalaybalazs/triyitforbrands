import Image from "next/image";

const profiles = [
  {
    name: "John Doe",
    age: 27,
    avatar: "/assets/spinner/avatar1.png",
    city: "London",
    country: "UK",
    features: [
      "ABC1",
      "Tesco Shopper",
      "Millennial",
      "Female",
      "Cat owner",
      "Loves to cook",
    ],
    chart: {
      percent: 100,
      color: "#34C759",
    },
  },
  {
    name: "Sophie Kim",
    age: 34,
    avatar: "/assets/spinner/avatar2.png",
    city: "Manchester",
    country: "UK",
    features: ["C2DE", "Gen X", "Female", "Dog owner", "Fitness enthusiast"],
    chart: {
      percent: 90,
      color: "#A7E45A",
    },
  },
  {
    name: "Amarjit Singh",
    age: 41,
    avatar: "/assets/spinner/avatar3.png",
    city: "Birmingham",
    country: "UK",
    features: [
      "ABC1",
      "ASDA Shopper",
      "Gen X",
      "Male",
      "Parent",
      "Enjoys gardening",
    ],
    chart: {
      percent: 80,
      color: "#FFD60A",
    },
  },
  {
    name: "Charlotte Evans",
    age: 23,
    avatar: "/assets/spinner/avatar4.png",
    city: "Bristol",
    country: "UK",
    features: [
      "ABC1",
      "Waitrose Shopper",
      "Gen Z",
      "Female",
      "Vegan",
      "Cycling fan",
    ],
    chart: {
      percent: 70,
      color: "#FF9F0A",
    },
  },
  {
    name: "James O'Connor",
    age: 47,
    avatar: "/assets/spinner/avatar5.png",
    city: "Leeds",
    country: "UK",
    features: [
      "ABC1",
      "Tesco Shopper",
      "Boomer",
      "Male",
      "Parent",
      "Golf lover",
    ],
    chart: {
      percent: 60,
      color: "#FF9500",
    },
  },
];

export const ProfileList = () => {
  return (
    <div className="w-full h-full md:pr-6">
      <div className="flex flex-col">
        {profiles.map((profile, i) => {
          const r = 14;
          const circumference = 2 * Math.PI * r;
          const percent = profile.chart?.percent || 0;
          const dash = (percent / 100) * circumference;

          return (
            <div
              key={profile.name}
              className="bg-white border border-slate-200/40 shadow-lg/5 rounded-xl p-4 max-w-160 relative flex items-center justify-between gap-4 mb-4 md:mb-0 md:[transform:translateY(var(--ty))_scale(var(--s))]"
              style={
                {
                  zIndex: 10 - Math.abs(i - 2),
                  "--ty": `${(i - 2) * -16}px`,
                  "--s": `${1 - Math.abs(i - 2) * 0.05}`,
                } as any
              }
            >
              <div>
                <div className="flex items-center gap-2">
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    width={100}
                    height={100}
                    className="size-12 rounded-full object-cover"
                  />
                  <span className="text-navy font-medium">
                    {profile.name}{" "}
                    <span className="opacity-40">{profile.age}</span>
                  </span>
                  {/** biome-ignore lint/performance/noImgElement: <explanation> */}
                  <img
                    src="https://www.svgrepo.com/show/401788/flag-for-united-kingdom.svg"
                    alt={profile.country}
                    width={100}
                    height={100}
                    className="size-4 rounded-full object-cover"
                  />
                  <span className="text-navy/70 font-medium">
                    {profile.city}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  {profile.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-navy text-sm font-medium bg-slate-100 rounded-full px-2.5 py-0.75"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <svg className="size-24" viewBox="0 0 36 36">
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
                  />{" "}
                  <text
                    x="18"
                    y="20.35"
                    className="percentage"
                    textAnchor="middle"
                    fontSize="6"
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
