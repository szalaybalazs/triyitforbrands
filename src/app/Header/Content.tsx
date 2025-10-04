"use client";

import { ChevronRight, Menu } from "@mynaui/icons-react";
import { useSetAtom } from "jotai";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FunctionComponent, Suspense } from "react";
import { iArticle } from ".";
import { DropDownAnchor, dropdownAtom } from "./Dropdown";
const Dropdown = dynamic(() => import("./Dropdown"), { ssr: false });
const Overlay = dynamic(() => import("./Overlay"), { ssr: false });

interface iContentProps {
  latestArticle: iArticle | null;
}

const Content: FunctionComponent<iContentProps> = ({ latestArticle }) => {
  const setDropdown = useSetAtom(dropdownAtom);

  const pathname = usePathname();
  const _handleClose = () => {
    setDropdown((prev) => ({ ...prev, visible: false }));
  };

  return (
    <>
      <div className="flex lg:hidden items-center justify-between w-full max-w-screen-lg lg:max-w-screen-2xl gap-8 py-2">
        <Link href="/">
          <Image src="/assets/logo.png" alt="logo" width={64} height={60} />
        </Link>
        <div className="flex items-center justify-end">
          <Link
            className="bg-brand group text-white text-sm font-semibold px-3.5 py-1.5 rounded-full cta flex items-center gap-1"
            href={`${pathname}?menu`}
          >
            <Menu className="size-5 stroke-2" />
          </Link>
          <Suspense>
            <Overlay latestArticle={latestArticle} />
          </Suspense>
        </div>
      </div>
      <div
        className="hidden lg:flex items-center-justify-center w-full max-w-screen-lg 2xl:max-w-screen-2xl gap-8"
        id="header-content"
      >
        <div className="py-4">
          <Link href="/">
            <Image src="/assets/logo.png" alt="logo" width={64} height={60} />
          </Link>
        </div>
        <div
          className="flex-1 flex items-center justify-start text-sm gap-8 font-semibold text-navy"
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
            className="bg-brand group text-white text-sm font-semibold pl-4.5 pr-2.5 py-1.5 rounded-full cta flex items-center gap-1"
            href="/demo"
          >
            Request a Demo
            <ChevronRight className="size-5 stroke-2 group-hover:translate-x-0.5 transition-all duration-300" />
          </Link>
        </div>
      </div>
    </>
  );
};

export default Content;
