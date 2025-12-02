"use client";

import { ArrowRight } from "@mynaui/icons-react";
import Link from "next/link";
import { FunctionComponent, useState } from "react";
import { cn } from "./cn";

interface iDemoButtonProps {
  className?: string;
}

const EmailButton: FunctionComponent<iDemoButtonProps> = ({ className }) => {
  const [email, setEmail] = useState("");
  return (
    <div
      className={cn(
        "p-0.5 rounded-full bg-white border border-brand flex items-center gap-2 text-navy",
        className,
      )}
    >
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="outline-none bg-transparent text-sm font-medium w-48 pl-4 pr-4 text-inherit"
      />
      <Link
        href="/demo"
        className={cn(
          "bg-brand transition-all group text-white font-semibold text-sm pl-5.5 pr-3.5 py-2.5 rounded-full w-fit flex items-center gap-2",
        )}
      >
        Get Started
        <ArrowRight className="size-5 stroke-2 md:group-hover:translate-x-1 transition-all duration-300" />
      </Link>
    </div>
  );
};

export default EmailButton;
