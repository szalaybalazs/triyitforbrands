"use client";

import { ChevronRight, Menu } from "@mynaui/icons-react";
import { useSetAtom } from "jotai";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  type FunctionComponent,
  Suspense,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cn } from "../cn";
import type { iArticle } from ".";
import { DropDownAnchor, dropdownAtom } from "./Dropdown";

const Dropdown = dynamic(() => import("./Dropdown"), { ssr: false });
const Overlay = dynamic(() => import("./Overlay"), { ssr: false });

interface iContentProps {
  latestArticle: iArticle | null;
}

const Content: FunctionComponent<iContentProps> = ({ latestArticle }) => {
  const [border, setBorder] = useState<boolean>(false);
  const setDropdown = useSetAtom(dropdownAtom);

  const pathname = usePathname();
  const _handleClose = () => {
    setDropdown((prev) => ({ ...prev, visible: false }));
  };

  const _handleScroll = () => {
    setBorder(window.scrollY > 40);
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    window.addEventListener("scroll", _handleScroll);
    _handleScroll();
    return () => {
      window.removeEventListener("scroll", _handleScroll);
    };
  }, []);

  const special = useMemo(() => {
    return {
      platform: pathname.includes("/company/platform"),
      community: pathname.includes("/company/community"),
    };
  }, [pathname]);

  return (
    <>
      <Suspense>
        <Overlay latestArticle={latestArticle} />
      </Suspense>
      <div
        className={cn(
          "w-full bg-white/80 sticky backdrop-blur-sm border-b border-white top-0 overflow-hidden transition-all z-[999] flex items-center justify-center px-6 text-navy",
          special.platform && "bg-black border-b border-white/10 text-white",
          special.community && "bg-transparent",
          border && "border-b border-slate-200/40",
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
          {/** biome-ignore lint/a11y/noStaticElementInteractions: <explanation> */}
          <div
            className="flex-1 flex items-center justify-start text-sm gap-8 font-semibold"
            onMouseLeave={_handleClose}
          >
            <DropDownAnchor href="/products" contentKey="services">
              Platform
            </DropDownAnchor>
            <DropDownAnchor contentKey="solutions">Solutions</DropDownAnchor>

            <DropDownAnchor contentKey="company">Company</DropDownAnchor>
            <DropDownAnchor contentKey="resources">Resources</DropDownAnchor>
            <Link onMouseEnter={_handleClose} href="/agencies">
              Agencies
            </Link>
            <Dropdown latestArticle={latestArticle} />
          </div>
          <div className="flex items-center justify-end">
            <Link
              href="/demo"
              className="transition-all group text-white md:hover:bg-navy/90 mix-blend-difference font-semibold rounded-full w-fit flex items-center gap-1.5 text-sm pl-4 pr-2 py-2 bg-navy"
            >
              Schedule a Demo
              <ChevronRight className="size-4.5 stroke-[2.5px] group-hover:scale-x-105 group-hover:translate-x-0.5 transition-all duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Content;
