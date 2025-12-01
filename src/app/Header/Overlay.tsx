"use client";

import { ChevronLeft, ChevronRight, X } from "@mynaui/icons-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { type FunctionComponent, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "../cn";
import type { iArticle } from ".";
import { getContentMap } from "./Dropdown";

const getDocument = () => {
  if (typeof window !== "undefined") {
    return window.document;
  }
  return null;
};

interface iOverlayProps {
  latestArticle: iArticle | null;
}

const Overlay: FunctionComponent<iOverlayProps> = ({ latestArticle }) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [page, setPage] = useState<string | null>(null);

  const _handleClose = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("menu");

    router.push(`${pathname}?${params.toString()}`);
  };

  const contentMap = useMemo(() => {
    return getContentMap(latestArticle);
  }, [latestArticle]);

  const visible = searchParams.get("menu") !== null;

  useEffect(() => {
    if (visible) {
      getDocument()!.body.style.overflow = "hidden";
    } else {
      getDocument()!.body.style.overflow = "auto";
    }
  }, [visible]);

  const _handleSelect = (key: string) => () => {
    setPage(key);
  };

  const el = getDocument()!.getElementById("overlay");
  if (!el) return null;

  return createPortal(
    <div
      className={cn(
        "fixed left-0 top-0 right-0 bottom-0 w-full h-full bg-white z-50 lg:hidden transition-all duration-320",
        visible
          ? "visible opacity-100 pointer-events-auto"
          : "invisible opacity-0 pointer-events-none",
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between px-6 pr-3 py-3 h-16 bg-brand text-white border-b border-slate-200/70",
          page && "pl-4",
        )}
      >
        {page ? (
          <>
            <span
              className="flex items-center gap-1 font-semibold cursor-pointer"
              onClick={() => setPage(null)}
            >
              <ChevronLeft className="size-6 stroke-2" />
              Back
            </span>
          </>
        ) : (
          <>
            <Link href="/">
              <Image src="/assets/logo.png" alt="logo" width={56} height={48} />
            </Link>
          </>
        )}
        <button
          onClick={_handleClose}
          className="group size-8 cursor-pointer text-sm font-semibold rounded-full cta flex items-center justify-center gap-1"
        >
          <X className="size-6 stroke-2" />
        </button>
      </div>
      <div className="flex flex-col relative">
        <div
          className={cn(
            "flex absolute top-0 left-0 w-full flex-col transition-all duration-320",
            page
              ? "-translate-x-12 opacity-0 invisible pointer-events-none"
              : "visible opacity-100",
          )}
        >
          <OverlayItem onClick={_handleSelect("services")} label="Services2" />
          <OverlayItem onClick={_handleSelect("solutions")} label="Solutions" />
          <OverlayItem onClick={_handleSelect("company")} label="Company" />
          <OverlayItem onClick={_handleSelect("resources")} label="Resources" />
          <OverlayItem href="/agencies" label="Agencies" />
        </div>
        {Object.entries(contentMap).map(([key, value]) => {
          return (
            <div
              key={key}
              className={cn(
                "absolute top-0 left-0 w-full flex-col p-1 rounded bg-white transition-all duration-320 max-h-[calc(100vh_-_64px)] overflow-x-hidden overflow-y-auto pb-24",
                page !== key
                  ? "translate-x-12 opacity-0 invisible pointer-events-none"
                  : "opacity-100 visible",
              )}
            >
              {value}
            </div>
          );
        })}
      </div>
      <Link
        href="/demo"
        className="flex absolute bottom-4 left-4 right-4 rounded-full items-center bg-brand justify-between py-2.5 px-6 text-white font-semibold pr-3.5"
      >
        <span className="font-semibold">Get Started</span>
        <ChevronRight className="size-6 stroke-2" />
      </Link>
    </div>,
    el,
  );
};

const OverlayItem: FunctionComponent<{
  href?: string;
  label: string;
  onClick?: () => void;
}> = ({ href, label, onClick }) => {
  return (
    <Link
      href={href || "#"}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          e.stopPropagation();
          onClick();
        }
      }}
      className="flex justify-between gap-3 items-center p-5 px-6 text-navy font-semibold border-b border-slate-200/40 pr-4.5"
    >
      <span>{label}</span>
      <ChevronRight className="size-5 stroke-2 text-slate-500" />
    </Link>
  );
};

export default Overlay;
