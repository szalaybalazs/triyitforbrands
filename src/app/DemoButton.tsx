import { ArrowRight } from "@mynaui/icons-react";
import Link from "next/link";
import { FunctionComponent } from "react";

interface iDemoButtonProps {}

const DemoButton: FunctionComponent<iDemoButtonProps> = () => {
  return (
    <Link
      href="/demo"
      className="bg-brand transition-all  group text-white font-bold text-sm pl-5.5 pr-3.5 py-2.5 rounded-full w-fit mt-6 flex items-center gap-2 bg-mesh cta-button animate-move-background"
    >
      Schedule a Demo
      <ArrowRight className="size-5 stroke-2 md:group-hover:translate-x-1 transition-all duration-300" />
    </Link>
  );
};

export default DemoButton;
