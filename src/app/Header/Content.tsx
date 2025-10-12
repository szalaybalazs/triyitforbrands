"use client";

import { ChevronRight, Menu } from "@mynaui/icons-react";
import { useSetAtom } from "jotai";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FunctionComponent, Suspense, useEffect, useMemo, useRef } from "react";
import { iArticle } from ".";
import { cn } from "../cn";
import { Gradient } from "../gradient";
import { DropDownAnchor, dropdownAtom } from "./Dropdown";
const Dropdown = dynamic(() => import("./Dropdown"), { ssr: false });
const Overlay = dynamic(() => import("./Overlay"), { ssr: false });

interface iContentProps {
  latestArticle: iArticle | null;
}

const Content: FunctionComponent<iContentProps> = ({ latestArticle }) => {
  const setDropdown = useSetAtom(dropdownAtom);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const pathname = usePathname();
  const _handleClose = () => {
    setDropdown((prev) => ({ ...prev, visible: false }));
  };

  const special = useMemo(() => {
    return {
      platform: pathname.includes("/company/platform"),
      community: pathname.includes("/company/community"),
    };
  }, [pathname]);

  useEffect(() => {
    if (canvasRef.current) {
      const gradient = new Gradient();
      // @ts-ignore
      gradient.initGradient(canvasRef.current, ["#EEA562", "#E26587"]);
    }
  }, []);

  return (
    <div
      className={cn(
        "w-full bg-gradient-to-r from-brand to-pink overflow-hidden transition-all z-30 flex items-center justify-center px-6 relative",
        special.platform && "bg-black border-b border-white/10",
        special.community && "bg-transparent"
      )}
    >
      <div className="flex lg:hidden z-10 items-center justify-between w-full max-w-screen-lg lg:max-w-screen-2xl gap-8 py-2">
        <Link href="/">
          <Image src="/assets/logo.png" alt="logo" width={64} height={60} />
        </Link>
        <div className="flex items-center justify-end">
          <Link
            className="bg-white group text-navy text-sm font-semibold px-4 py-1.5 rounded-full cta flex items-center gap-1"
            href={`${pathname}?menu`}
          >
            <Menu className="size-5.5 stroke-2" />
          </Link>
          <Suspense>
            <Overlay latestArticle={latestArticle} />
          </Suspense>
        </div>
      </div>
      <div
        className="hidden z-10 lg:flex items-center-justify-center w-full max-w-screen-lg 2xl:max-w-screen-xl gap-8"
        id="header-content"
      >
        <div className="py-4">
          <Link href="/">
            <Image src="/assets/logo.png" alt="logo" width={64} height={60} />
          </Link>
        </div>
        <div
          className="flex-1 flex items-center justify-start text-sm gap-8 font-semibold text-white"
          onMouseLeave={_handleClose}
        >
          <DropDownAnchor contentKey="services">Services</DropDownAnchor>
          <DropDownAnchor contentKey="solutions">Solutions</DropDownAnchor>
          <Link onMouseEnter={_handleClose} href="/agencies">
            Agencies
          </Link>
          <DropDownAnchor contentKey="company">Company</DropDownAnchor>
          <DropDownAnchor contentKey="resources">Resources</DropDownAnchor>
          <Dropdown latestArticle={latestArticle} />
        </div>
        <div className="flex items-center justify-end">
          <Link
            href="/demo"
            className="transition-all group text-navy md:hover:bg-white/90 mix-blend-difference font-semibold rounded-full w-fit flex items-center gap-1.5 text-sm pl-4 pr-2 py-2 bg-white"
          >
            Schedule a Demo
            <ChevronRight className="size-4.5 stroke-[2.5px] group-hover:scale-x-105 group-hover:translate-x-0.5 transition-all duration-300" />
          </Link>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        width={1200}
        height={100}
        className={cn(
          "inset-0 absolute w-full h-full scale-150 blur-sm opacity-95 transition-all",
          (special.platform || special.community) && "opacity-0"
        )}
      />
    </div>
  );
};

export default Content;
