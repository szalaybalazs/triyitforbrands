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
  },
  {
    name: "Sophie Kim",
    age: 34,
    avatar: "/assets/spinner/avatar2.png",
    city: "Manchester",
    country: "UK",
    features: ["C2DE", "Gen X", "Female", "Dog owner", "Fitness enthusiast"],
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
  },
];

export const ProfileList = () => {
  return (
    <div className="w-full h-full pr-6">
      <div className="flex-col">
        {profiles.map((profile, i) => (
          <div
            key={profile.name}
            className="bg-white border border-slate-200/40 shadow-lg/5 rounded-xl p-4 max-w-160 relative"
            style={{
              zIndex: 10 - Math.abs(i - 2),
              transform: `translateY(${(i - 2) * -16}px) scale(${
                1 - Math.abs(i - 2) * 0.05
              })`,
            }}
          >
            <div className="flex items-center gap-2">
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={100}
                height={100}
                className="size-12 rounded-full object-cover"
              />
              <span className="text-navy font-medium">
                {profile.name} <span className="opacity-40">{profile.age}</span>
              </span>
              <img
                src={
                  "https://www.svgrepo.com/show/401788/flag-for-united-kingdom.svg"
                }
                alt={profile.country}
                width={100}
                height={100}
                className="size-4 rounded-full object-cover"
              />
              <span className="text-navy/70 font-medium">{profile.city}</span>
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
        ))}
      </div>
    </div>
  );
};
