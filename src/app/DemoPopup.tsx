"use client";

import { X } from "@mynaui/icons-react";
import { type FunctionComponent, useEffect, useState } from "react";
import { cn } from "./cn";
import DemoButton from "./DemoButton";

interface iDemoPopupProps {
  label?: string;
}

const DemoPopup: FunctionComponent<iDemoPopupProps> = ({ label }) => {
  const [isVisible, setIsVisible] = useState(false);
  const _handleScroll = () => {
    if (sessionStorage.getItem("demoPopupClosed")) return;
    if (window.scrollY > window.innerHeight * 0.8) setIsVisible(true);
  };

  const _handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem("demoPopupClosed", "true");
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    _handleScroll();
    window.addEventListener("scroll", _handleScroll);
    return () => window.removeEventListener("scroll", _handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 left-4 flex justify-center z-[100] transition-all duration-500",
        isVisible
          ? "opacity-100 visible"
          : "opacity-0 invisible translate-y-32",
      )}
    >
      <div className="bg-white rounded-full p-5 pl-8 gap-4 shadow-2xl/15 flex items-center relative">
        <h2 className="text-lg font-bold text-navy">
          {label || "Ready to get started with Triyit?"}
        </h2>
        <DemoButton className="text-sm px-4 py-2" label="Schedule a Demo" />
        <button
          onClick={_handleClose}
          type="button"
          className="cursor-pointer text-navy font-semibold text-sm absolute -right-1.5 -top-1.5 size-8 bg-white rounded-full transition-all duration-300 flex items-center justify-center"
        >
          <X className="size-4.5 stroke-[2.5px] text-navy transition-all duration-300" />
        </button>
      </div>
    </div>
  );
};

export default DemoPopup;
