import { ArrowRight } from "@mynaui/icons-react";
import Link from "next/link";
import { FunctionComponent } from "react";

interface iDemoButtonProps {}

const DemoButton: FunctionComponent<iDemoButtonProps> = () => {
  return (
    <Link
      href="/demo"
      className="bg-brand uppercase group text-white font-semibold px-5.5 py-2.5 rounded-full w-fit mx-auto mt-6 flex items-center gap-2"
    >
      Request a Demo
      <ArrowRight className="size-5 stroke-2 md:group-hover:translate-x-1 transition-all duration-300" />
    </Link>
  );
};

export default DemoButton;
