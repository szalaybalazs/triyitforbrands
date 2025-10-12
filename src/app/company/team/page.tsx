import Resources from "@/app/Resources";
import Image from "next/image";
import { FunctionComponent } from "react";

interface ipageProps {}

interface iTeamMember {
  name: string;
  title: string;
  email: string;
  image?: string;
}

const teamMembers: iTeamMember[] = [
  {
    name: "Alex Barron",
    title: "Founder & CEO",
    email: "alex@triyit.co.uk",
  },
  {
    name: "Derek Connor",
    title: "COO",
    email: "derek@triyit.co.uk",
  },
  {
    name: "Ronnie Barron",
    title: "CFO",
    email: "ronnie@triyit.co.uk",
  },
  {
    name: "Joshua Pearce",
    title: "CPO",
    email: "joshua@triyit.co.uk",
  },
  {
    name: "Balázs Szalay",
    title: "CTO",
    email: "balazs@triyit.co.uk",
    image: "/assets/team/balazs.png",
  },
  {
    name: "Anne McQueen",
    title: "EA",
    email: "anne@triyit.co.uk",
  },
  {
    name: "Nicola Campbell",
    title: "Finance",
    email: "nicola@triyit.co.uk",
  },
  {
    name: "Holly Entwisle",
    title: "Product Manager",
    email: "holly@triyit.co.uk",
  },
  {
    name: "Lina Mileskine",
    title: "Campaign Manager",
    email: "lina@triyit.co.uk",
  },

  {
    name: "Graham Looney",
    title: "Lead Sales",
    email: "graham@triyit.co.uk",
  },
  {
    name: "Jolly Balladolid",
    title: "Sales",
    email: "jolly@triyit.co.uk",
  },
  {
    name: "Sam Henery",
    title: "Sales",
    email: "sam@triyit.co.uk",
  },
  {
    name: "Pontsho Moloi",
    title: "Sales",
    email: "pontsho@triyit.co.uk",
  },
  {
    name: "Sunay Shah",
    title: "Sales",
    email: "sunay@triyit.co.uk",
  },
  {
    name: "Ryan Clure",
    title: "Community Manager",
    email: "ryan@triyit.co.uk",
  },
  {
    name: "Rachel Forbes",
    title: "Creative",
    email: "rachel@triyit.co.uk",
  },
  {
    name: "Alexander Pavao",
    title: "Creative",
    email: "alexander@triyit.co.uk",
  },
  {
    name: "Bethan Lang",
    title: "Marketing",
    email: "bethan@triyit.co.uk",
  },
  {
    name: "Assean Sheikh",
    title: "Marketing",
    email: "assean@triyit.co.uk",
  },
];

const data: iTeamMember[] = [
  {
    name: "Adam Morris",
    title: "Lead Data Analyst",
    email: "adam@triyit.co.uk",
  },
  {
    name: "Taylor Healy",
    title: "Data Analyst",
    email: "taylor@triyit.co.uk",
  },
  {
    name: "Alice Chen",
    title: "Data Analyst",
    email: "alice@triyit.co.uk",
  },
  {
    name: "Peter Damyanov",
    title: "Data Analyst",
    email: "peter@triyit.co.uk",
  },
];

const developers: iTeamMember[] = [
  {
    name: "Markus Ivancsics",
    title: "Lead Engineer",
    email: "markus@triyit.co.uk",
    image: "/assets/team/markus.png",
  },
  {
    name: "Ákos Ludvig",
    title: "Data Scientist",
    email: "akos@triyit.co.uk",
    image: "/assets/team/akos.jpeg",
  },
  {
    name: "Oliver Raisz",
    title: "Frontend Developer",
    email: "oliver@triyit.co.uk",
    image: "/assets/team/oliver.jpeg",
  },
  {
    name: "Balint Kostyál",
    title: "Full Stack Developer",
    email: "balint@triyit.co.uk",
    image: "/assets/team/balint.png",
  },
  {
    name: "Péter Herman",
    title: "Intern",
    email: "peter@triyit.co.uk",
    image: "/assets/team/peter-herman.jpeg",
  },
];

const page: FunctionComponent<ipageProps> = () => {
  return (
    <>
      <div className="w-full px-6">
        <div className="max-w-screen-lg 2xl:max-w-screen-xl flex flex-col-reverse lg:flex-row gap-x-8 gap-y-12 mx-auto lg:mt-24 pb-6">
          <div className="flex flex-col items-start flex-1 justify-center">
            <h2 className="w-full text-md md:text-lg font-semibold text-brand text-center lg:text-left">
              Our Team
            </h2>
            <h1 className="w-full text-2xl md:text-5xl leading-16 font-semibold text-navy lg:mt-4 text-center lg:text-left mt-2">
              Lorem ipsum dolor sit amet consectetur.
            </h1>
            <p className="w-full text-navy font-medium lg:mt-8 text-center lg:text-left">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Et ab
              maxime aliquam autem. Tenetur et laudantium placeat quia, illum
              aperiam accusantium, saepe nostrum exercitationem itaque nulla
              necessitatibus obcaecati labore voluptates quo beatae?
            </p>
          </div>
          <div className="flex-1 relative h-160">
            <div className="md:absolute top-0 left-0 bottom-0 lg:w-[150%]">
              <Image
                src="/assets/team/team.jpeg"
                alt="team"
                width={1000}
                height={1000}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full px-6 bg-slate-50 pt-32 mt-24 pb-24">
        <div className="max-w-screen-lg 2xl:max-w-screen-xl mx-auto text-center lg:text-left flex flex-col gap-x-8 gap-y-0 lg:gap-y-0 items-center lg:grid grid-cols-1 md:grid-cols-2 w-full">
          <span className="col-span-2 text-md md:text-lg w-full font-semibold text-brand">
            Our values
          </span>
          <h2 className="col-span-2 text-2xl mb-4 lg:mb-6 md:text-4xl w-full leading-16 font-semibold text-navy">
            We are a bunch of passionate people
          </h2>
          <p className="text-navy/70 font-medium lg:max-w-128">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium
            dolore, repellendus ad tempore itaque reprehenderit magni beatae
            maxime molestiae saepe dolor, nulla doloremque sint explicabo
            excepturi sit, unde non accusantium? Necessitatibus minus, obcaecati
            suscipit laborum incidunt nobis. Consequatur, animi veniam! Deleniti
            aliquid ipsam exercitationem placeat ea sunt nulla.
          </p>
          <p className="text-navy/70 font-medium lg:max-w-128 h-full mt-4 lg:mt-0">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugiat,
            maiores velit. Exercitationem perspiciatis hic impedit aut. Dolore,
            laborum minus, quisquam rerum, sapiente sed minima numquam
            asperiores nam quas hic perferendis similique molestiae.
          </p>
        </div>
        <div className="max-w-screen-lg mt-32 2xl:max-w-screen-xl mx-auto text-center lg:text-left flex flex-col gap-x-8 gap-y-8 sm:gap-y-0 items-center sm:grid grid-cols-1 md:grid-cols-2 w-full">
          <div className="flex-flex-col">
            <span className="col-span-2 text-md md:text-lg w-full font-semibold text-brand">
              Growing
            </span>
            <h2 className="col-span-2 text-2xl mb-4 lg:mb-6 md:text-4xl w-full mt-4 font-semibold text-navy">
              Continuously learning and expanding our expertise
            </h2>
            <p className="text-navy/70 font-medium lg:max-w-128">
              Each new project presents unique challenges that push us beyond
              our comfort zone. That's why we're always looking for talented
              individuals like yourself who bring fresh perspectives and
              specialized expertise to our team. At Triyit, we believe in
              empowering our people from day one - you'll receive thorough
              onboarding and quickly take on meaningful responsibilities. We've
              found that small, focused teams can achieve remarkable results
              when given the right support and autonomy.
            </p>
          </div>
          <div className="flex-1">
            <div className="flex-1 relative flex flex-col bg-white rounded-md overflow-hidden mx-auto lg:w-120 h-full">
              <div className="flex-1 -trapezoid-sm">
                <Image
                  src="/assets/team/markus.png"
                  alt="markus"
                  width={1000}
                  height={600}
                />
              </div>
              <div className="p-6">
                <p className="text-slate-700 font-serif text-xl font-semibold">
                  "The rapid evolution of our technology stack and ambitious
                  product goals push you to continuously learn, experiment with
                  new approaches, and deeply understand engineering challenges
                  from multiple angles."
                </p>
                <span className="text-navy mt-4 text-sm block">
                  <strong className="font-semibold">Markus Ivancsics</strong>,{" "}
                  <span className="font-medium text-navy/70">Engineering</span>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-screen-lg mt-32 2xl:max-w-screen-xl mx-auto text-center lg:text-left flex flex-col gap-x-8 gap-y-0 lg:gap-y-0 items-center lg:grid grid-cols-1 md:grid-cols-2 w-full">
          <span className="col-span-2 text-md md:text-lg w-full font-semibold text-brand">
            Experience
          </span>
          <h2 className="col-span-2 text-2xl mb-4 lg:mb-6 md:text-4xl w-full font-semibold text-navy">
            Growth comes from embracing different perspectives
          </h2>
          <p className="text-navy/70 font-medium lg:max-w-128">
            At Triyit, we believe that the best solutions come from diverse
            thinking and collaborative problem-solving. We seek team members who
            approach challenges with an open mind and aren't afraid to challenge
            their own assumptions. Our work requires careful analysis and
            creative thinking - we're building innovative solutions in the
            retail technology space that require both attention to detail and
            bold vision. While retail tech may seem complex from the outside, we
            see it as an exciting space where technology meets real human needs.
            Many of our most successful team members came from different
            industries, bringing fresh perspectives that help us think
            differently about retail challenges.
          </p>
          <p className="text-navy/70 font-medium lg:max-w-128 h-full mt-4 lg:mt-0">
            We value both versatile problem-solvers who can adapt to different
            challenges, and deep domain experts who push the boundaries in their
            specific areas. Our culture emphasizes continuous learning and
            growth for everyone on the team. We foster an environment of mutual
            respect and support, where team members feel empowered to take
            initiative and propose new ideas. At Triyit, we believe innovation
            happens when people feel safe to experiment and learn from both
            successes and setbacks.
          </p>
        </div>
      </div>
      <div className="w-full px-6">
        <div className="max-w-screen-lg flex flex-col items-center mx-auto mt-24 pb-6">
          <h2 className="text-md md:text-lg font-semibold text-brand text-center">
            Our Team
          </h2>
          <h1 className="text-2xl md:text-5xl md:leading-16 text-center font-semibold text-navy mt-2">
            Meet our Team
            <br />
            <div className="span text-slate-500">
              Passionate. Proactive. Expert.
            </div>
          </h1>
          <p className="text-navy font-medium mt-6 text-center">
            Our team is a group of dedicated professionals who are passionate
            about what they do.
          </p>
        </div>
      </div>
      <div className="px-6 w-full mt-16 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 gap-y-8 max-w-screen-lg 2xl:max-w-screen-xl mx-auto">
          {teamMembers.map((member, index) => (
            <TeamMember
              key={index}
              name={member.name}
              title={member.title}
              email={member.email}
              image={member.image}
            />
          ))}
        </div>
      </div>
      <div className="px-6 w-full mt-12 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 gap-y-8 max-w-screen-lg 2xl:max-w-screen-xl mx-auto">
          {data.map((member, index) => (
            <TeamMember
              key={index}
              name={member.name}
              title={member.title}
              email={member.email}
              image={member.image}
            />
          ))}
        </div>
      </div>
      <div className="px-6 w-full mt-12 pb-32">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 gap-y-8 max-w-screen-lg 2xl:max-w-screen-xl mx-auto">
          {developers.map((member, index) => (
            <TeamMember
              key={index}
              name={member.name}
              title={member.title}
              email={member.email}
              image={member.image}
            />
          ))}
        </div>
      </div>

      <div className="w-full px-6 bg-slate-50 pt-24 pb-24">
        <div className="max-w-screen-lg 2xl:max-w-screen-xl mx-auto flex flex-col-reverse items-center lg:grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          <div className="flex flex-col items-start justify-center text-center lg:text-left">
            <span className="text-md md:text-lg w-full font-semibold text-brand">
              Join our team
            </span>
            <h2 className="text-2xl md:text-4xl w-full leading-16 font-semibold text-navy mt-2">
              We are still growing
            </h2>
            <p className="text-navy font-medium mt-4 max-w-128">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Laudantium maiores necessitatibus dolores!
            </p>
          </div>
          <div className="h-full lg:min-h-128 relative">
            <div className="lg:absolute top-0 left-0 bottom-0 w-[50vw]">
              <Image
                src="https://placehold.co/600x400/4F46E5/FFFFFF?text=Team Photo"
                alt="team"
                width={1000}
                height={1000}
                className="h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="h-24"></div>
      <Resources />
    </>
  );
};

interface iTeamMemberProps {
  name: string;
  title: string;
  image?: string;
  email: string;
}

const TeamMember: FunctionComponent<iTeamMemberProps> = ({
  name,
  title,
  image,
  email,
}) => {
  return (
    <div className="flex flex-col items-center">
      <Image
        src={image || `https://avatar.iran.liara.run/public?u=${email}`}
        className="size-36 rounded-full"
        alt={name}
        width={144}
        height={144}
      />
      <h3 className="text-navy leading-none font-medium mt-8">{name}</h3>
      <p className="text-slate-500 leading-none mt-1 font-medium text-sm">
        {title}
      </p>
    </div>
  );
};

export default page;
