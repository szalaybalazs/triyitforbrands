import { ArrowRight } from "@mynaui/icons-react";
import Link from "next/link";
import type { FunctionComponent } from "react";
import { cn } from "./cn";

interface iDemoButtonProps {
  className?: string;
  label?: string;
  href?: string;
}

const DemoButton: FunctionComponent<iDemoButtonProps> = ({
  className,
  label,
  href,
}) => {
  return (
    <Link
      href={href || "/demo"}
      className={cn(
        "bg-brand transition-all group text-white font-semibold text-sm pl-5.5 pr-3.5 py-2.5 rounded-full w-fit flex items-center gap-2",
        className,
      )}
    >
      {label || "Schedule a Demo"}
      <ArrowRight className="size-5 stroke-2 md:group-hover:translate-x-1 transition-all duration-300" />
    </Link>
  );
};

export default DemoButton;
