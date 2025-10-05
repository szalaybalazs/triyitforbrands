"use client";

import { X } from "@mynaui/icons-react";
import Image from "next/image";
import { SVGProps, useEffect, useState } from "react";

interface AdTrafficDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectB2C: () => void;
  onSelectB2B: () => void;
}

const UserGroup = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-user-group"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M12 13a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v3a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1 1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-3a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3zM7 9a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm10 0a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"
      fill="currentColor"
      opacity={0.5}
    />
    <path
      d="M12 13a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm-3 1h6a3 3 0 0 1 3 3v3a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-3a3 3 0 0 1 3-3z"
      fill="currentColor"
    />
  </svg>
);

const Store = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-store"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M5 8h14a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zm1 2v7h12v-7H6z"
      fill="currentColor"
      opacity={0.5}
    />
    <path
      d="M6 12a4 4 0 0 1-4-4 1 1 0 0 1 .1-.45l2-4A1 1 0 0 1 5 3h14a1 1 0 0 1 .9.55l2 4c.06.14.1.3.1.45a4 4 0 0 1-7 2.65 3.99 3.99 0 0 1-6 0A3.99 3.99 0 0 1 6 12z"
      fill="currentColor"
    />
  </svg>
);

export default function AdTrafficDialog({
  isOpen,
  onClose,
  onSelectB2C,
  onSelectB2B,
}: AdTrafficDialogProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = "hidden";
    } else {
      setIsVisible(false);
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <button
        onClick={onClose}
        className="fixed size-8 top-4 cursor-pointer right-4 flex items-center justify-center bg-white/40 md:hover:bg-white/60 rounded-full transition-colors"
        aria-label="Close dialog"
      >
        <X className="size-5 text-white stroke-2" />
        <span className="sr-only">Close dialog</span>
      </button>

      <div className="relative bg-white rounded-xl shadow-2xl/10 max-w-screen-sm w-full mx-1 md:mx-4 p-4 md:p-6 transform transition-all duration-300 ease-out">
        <div className="text-center">
          <div className="mb-8 flex flex-col items-center justify-center pt-4">
            <Image
              src="/assets/logo.png"
              alt="Triyit"
              width={100}
              height={100}
            />
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-1 mt-4">
              Welcome to Triyit!
            </h2>
            <p className="text-slate-500 max-w-96 font-medium text-sm md:text-md">
              We couldn't determine which experience you're looking for. Which
              of the following options describes you best?
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-2 md:gap-4">
            <button onClick={onSelectB2C} className="">
              <div className="flex flex-col items-center justify-center gap-2 p-6 pt-8 rounded-lg bg-sky-50 md:hover:bg-sky-100 cursor-pointer">
                <UserGroup className="size-16 text-sky-500" />
                <div>
                  <h3 className="font-bold text-navy mt-4 md:text-lg text-sm">
                    I&apos;m a Consumer
                  </h3>
                  <p className="text-xs md:text-sm text-slate-500 mt-1">
                    Interested in receiving personalised product samples and
                    discovering new favourite brands
                  </p>
                </div>
              </div>
            </button>
            <button onClick={onSelectB2B} className="">
              <div className="flex flex-col items-center justify-center gap-2 p-6 pt-8 rounded-lg bg-rose-50/40 md:hover:bg-rose-50 cursor-pointer">
                <Store className="size-16 text-rose-500" />
                <div>
                  <h3 className="font-bold text-navy mt-4 md:text-lg text-sm">
                    I&apos;m a Business
                  </h3>
                  <p className="text-xs md:text-sm text-slate-500 mt-1">
                    Representing brand and interested in using Triyit&apos;s B2B
                    service suite to engage my target audience
                  </p>
                </div>
              </div>
            </button>
          </div>

          <div className="mt-4 md:mt-6 text-xs text-slate-500 font-medium">
            You can always switch between experiences later
          </div>
        </div>
      </div>
    </div>
  );
}
