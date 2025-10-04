"use client";

import {
  ChevronDown,
  ChevronRight,
  DesktopSolid,
  EarthSolid,
  UsersSolid,
} from "@mynaui/icons-react";
import { atom, useAtom } from "jotai";
import Link from "next/link";
import React, {
  FunctionComponent,
  PropsWithChildren,
  SVGProps,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { iArticle } from ".";
import { cn } from "../cn";

export const dropdownAtom = atom<{
  visible: boolean;
  contentKey: string;
  offsetLeft: number;
  targetLeft: number;
}>({
  visible: false,
  contentKey: "services",
  offsetLeft: 120,
  targetLeft: 120,
});

const getDocument = () => {
  if (typeof window !== "undefined") {
    return window.document;
  }
  return null;
};

const Announcement = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-announcement"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="m5.04 14.3-.1-.3H4a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1a1 1 0 0 1 1-1h6.34a3 3 0 0 0 2.12-.88l1.66-1.66A5 5 0 0 1 19.66 3H21a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-1.34a5 5 0 0 1-3.54-1.46l-1.66-1.66a3 3 0 0 0-2.12-.88H11v5a1 1 0 0 1-1 1H8a1 1 0 0 1-.95-.68l-2-5.98a1 1 0 0 1 0-.05z"
      className="fill-current"
      opacity={0.5}
    />
    <rect width={8} height={10} x={4} y={6} className="fill-current" rx={1} />
  </svg>
);

const Presentation = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-presentation"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="m11 18.62-6.55 3.27a1 1 0 0 1-.9-1.78L11 16.38V5a1 1 0 0 1 2 0v11.38l7.45 3.73a1 1 0 0 1-.9 1.78L13 18.62V21a1 1 0 0 1-2 0v-2.38z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="M21 14a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2V4a1 1 0 1 1 0-2h18a1 1 0 0 1 0 2v10z"
      className="fill-current"
    />
  </svg>
);

const Cart = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-shopping-cart"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M7 4h14a1 1 0 0 1 .9 1.45l-4 8a1 1 0 0 1-.9.55H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="M17.73 19a2 2 0 1 1-3.46 0H8.73a2 2 0 1 1-3.42-.08A3 3 0 0 1 5 13.17V4H3a1 1 0 1 1 0-2h3a1 1 0 0 1 1 1v10h11a1 1 0 0 1 0 2H6a1 1 0 0 0 0 2h12a1 1 0 0 1 0 2h-.27z"
      className="fill-current"
    />
  </svg>
);

const ChatGroup = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-chat-group-alt"
    viewBox="0 0 24 24"
    {...props}
  >
    <rect
      width={16}
      height={13}
      x={2}
      y={2}
      className="fill-current"
      opacity={0.5}
      rx={2}
    />
    <path
      d="M6 16V8c0-1.1.9-2 2-2h12a2 2 0 0 1 2 2v13a1 1 0 0 1-1.7.7L16.58 18H8a2 2 0 0 1-2-2z"
      className="fill-current"
    />
  </svg>
);

const ClickTarget = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-click-target"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M21.97 12.73c-.25-.22-.56-.4-.92-.54L20 11.8a8 8 0 1 0-8.2 8.2l.4 1.06c.12.36.3.67.53.92a10 10 0 1 1 9.25-9.25zm-10.95 5.19a6 6 0 1 1 6.9-6.9l-2.39-.9a4 4 0 1 0-5.41 5.41l.9 2.39z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="m17.96 16.54 3.75 3.75a1 1 0 0 1-1.42 1.42l-3.75-3.75-.57 2.28a1 1 0 0 1-1.9.11l-3-8a1 1 0 0 1 1.28-1.29l8 3a1 1 0 0 1-.1 1.91l-2.3.57z"
      className="fill-current"
    />
  </svg>
);

const Deliver = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-deliver"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M20 18a3 3 0 0 0-6 0 1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h5.33a1 1 0 0 1 .95.68l1.67 5c.03.1.05.21.05.32v3a1 1 0 0 1-1 1h-1zm-.39-5-1-3H16v3h3.61zM7 20a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm10 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="M10 18a3 3 0 0 0-6 0H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v12h-4z"
      className="fill-current"
    />
  </svg>
);

const Mail = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-mail"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M22 8.62V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.62l9.55 4.77a1 1 0 0 0 .9 0L22 8.62z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="m12 11.38-10-5V6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v.38l-10 5z"
      className="fill-current"
    />
  </svg>
);

const Book = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-book-closed"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M5 3h2l5 2 5-2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="M7 3h10v11a1 1 0 0 1-1.45.9L12 13.11l-3.55 1.77A1 1 0 0 1 7 14V3z"
      className="fill-current"
    />
  </svg>
);

const Dashboard = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="icon-dashboard"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      d="M3 11h2a1 1 0 0 1 0 2H3v-2zm3.34-6.07 1.42 1.41a1 1 0 0 1-1.42 1.42L4.93 6.34l1.41-1.41zM13 3v2a1 1 0 0 1-2 0V3h2zm6.07 3.34-1.41 1.42a1 1 0 1 1-1.42-1.42l1.42-1.41 1.41 1.41zM21 13h-2a1 1 0 0 1 0-2h2v2z"
      className="fill-current"
    />
    <path
      d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zm-6.93-6h13.86a8 8 0 1 0-13.86 0z"
      className="fill-current"
      opacity={0.5}
    />
    <path
      d="M11 14.27V9a1 1 0 0 1 2 0v5.27a2 2 0 1 1-2 0z"
      className="fill-current"
    />
  </svg>
);

const SampleSmart = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={26}
    height={26}
    viewBox="0 0 26 26"
    fill="none"
    {...props}
  >
    <mask
      id="a"
      width={28}
      height={28}
      x={-1}
      y={-1}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: "alpha",
      }}
    >
      <path fill="#D9D9D9" stroke="#000" d="M13 13v13h12.5L26 0H0v13h13Z" />
    </mask>
    <g stroke="#1A1F3D" strokeWidth={2} mask="url(#a)">
      <rect width={24} height={24} x={1} y={1} rx={12} />
      <rect width={15} height={15} x={5.5} y={5.5} rx={7.5} />
    </g>
    <rect width={7} height={7} x={9.5} y={9.5} fill="#F3931E" rx={3.5} />
  </svg>
);

const ValidateNow = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={26}
    height={25}
    fill="none"
    viewBox="0 0 26 25"
    {...props}
  >
    <path
      stroke="#1A1F3D"
      strokeWidth={2}
      d="M4.086 23.507v-4.593a.771.771 0 0 0-.772-.771A2.314 2.314 0 0 1 1 15.829V4a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v11.143a3 3 0 0 1-3 3H10.655a1 1 0 0 0-.687.273l-5.545 5.237a.2.2 0 0 1-.337-.146Z"
    />
    <rect
      width={4.114}
      height={4.114}
      x={5.457}
      y={7.514}
      fill="#F19100"
      rx={2.057}
    />
    <rect
      width={4.114}
      height={4.114}
      x={10.943}
      y={7.514}
      fill="#F19100"
      rx={2.057}
    />
    <rect
      width={4.114}
      height={4.114}
      x={16.429}
      y={7.514}
      fill="#F19100"
      rx={2.057}
    />
  </svg>
);

const BrandTracker = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={26}
    height={26}
    fill="none"
    viewBox="0 0 26 26"
    {...props}
  >
    <path
      fill="#F19101"
      d="M6.198 12.875c-.271 1.005-1.324 1.914-3.062 1.914-1.737 0-1.674-.224-2.136-.638l.845-1.053c.367.335.957.527 1.594.527.638 0 1.212-.287 1.356-.766.143-.478-.144-.733-.941-.733h-.638l.255-.909L5.114 9.83H2.53l.303-1.1H7.09l-.256.893-1.801 1.53c1.052.176 1.419.83 1.18 1.706l-.016.016ZM11.89 12.811c-.335 1.212-1.563 1.978-2.854 1.978-1.292 0-2.44-1.02-1.898-2.934.574-2.041 2.153-3.189 4.002-3.189 1.85 0 1.228.144 1.579.399l-.797 1.004c-.272-.223-.654-.303-1.053-.303-1.02 0-1.833.59-2.184 1.722.446-.35 1.02-.526 1.658-.526 1.18 0 1.898.733 1.579 1.85h-.032Zm-1.387.064c.143-.542-.16-.893-.782-.893-.621 0-1.164.367-1.307.893-.144.51.143.877.829.877.686 0 1.116-.335 1.26-.877ZM12.703 11.727c.542-1.96 1.96-3.061 3.46-3.061 1.498 0 2.296 1.116 1.753 3.061-.542 1.961-1.96 3.062-3.46 3.062-1.498 0-2.295-1.117-1.753-3.062Zm3.81 0c.383-1.339.048-1.897-.653-1.897-.702 0-1.34.558-1.722 1.897-.383 1.34-.048 1.898.653 1.898.702 0 1.356-.559 1.722-1.898ZM19.208 9.686a1.134 1.134 0 0 1 1.068-.813c.463 0 .75.32.622.813-.128.479-.606.83-1.068.83-.463 0-.75-.351-.606-.83h-.016Z"
    />
    <path
      fill="#1E1C3C"
      stroke="#1A1F3D"
      strokeLinejoin="round"
      strokeWidth={0.5}
      d="M11.284 17.61a.25.25 0 0 0-.138.206l-.08 1.084a.25.25 0 0 0 .231.267l4.02.302c-1.012.759-2.346 1.642-3.835 2.333-1.76.817-3.716 1.356-5.605 1.125h-.002c-1.332-.154-2.244-.683-2.784-1.514-.773-1.205-.664-2.889-.473-4a.25.25 0 0 0-.247-.292h-1.1a.25.25 0 0 0-.247.21c-.21 1.308-.286 3.332.738 4.927.814 1.271 2.148 2.019 3.94 2.233.35.05.713.066 1.054.066 3.674 0 7.266-2.15 9.452-3.776l-.564 3.808a.25.25 0 0 0 .211.284l1.084.16a.25.25 0 0 0 .284-.21l.973-6.474a.25.25 0 0 0-.229-.286l-6.52-.494a.25.25 0 0 0-.131.025l-.032.016ZM20.875 2.583a.25.25 0 0 0 .076.04c.792.249 1.408.675 1.852 1.266.445.594.728 1.37.828 2.332v.001c.206 1.867-.712 4.07-1.826 5.965a28.637 28.637 0 0 1-2.803 3.906.25.25 0 0 0 .011.337l.766.782a.25.25 0 0 0 .366-.01 28.94 28.94 0 0 0 3.015-4.178c1.22-2.076 2.309-4.651 2.052-6.984-.14-1.256-.53-2.318-1.172-3.156-.642-.84-1.523-1.442-2.62-1.79-2.085-.662-4.875-.357-7.836.818-2.466.968-4.761 2.436-6.288 3.98a.25.25 0 0 0 .177.425h1.61a.25.25 0 0 0 .161-.058c1.56-1.31 3.696-2.479 5.847-3.191 2.124-.704 4.223-.948 5.784-.485Z"
    />
  </svg>
);

const Ihut = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={21}
    height={26}
    fill="none"
    viewBox="0 0 21 26"
    {...props}
  >
    <path
      fill="#F19101"
      d="M17 24.5H6.5l-4-1-1-2.5L4 16l4.5 1 3-1 4.5-.5 3.5 5.5-.5 2.5-2 1Z"
    />
    <path
      fill="#1D1D3C"
      stroke="#1D1D3C"
      strokeLinejoin="round"
      strokeWidth={0.5}
      d="M4.98 16.058c1.886.552 3.863.349 5.653-.6l-5.652.6Zm0 0 3.394-6.176a.728.728 0 0 0 .087-.35V4.064h.21a.714.714 0 0 0 .708-.72c0-.393-.31-.72-.709-.72h-.915a.215.215 0 0 1-.209-.22c0-.125.1-.219.209-.219h5.494c.11 0 .21.094.21.22s-.1.22-.21.22h-.915a.714.714 0 0 0-.709.72c0 .392.31.719.71.719h.208v5.468c0 .123.03.243.089.35l2.48 4.517a8.924 8.924 0 0 0-4.48 1.06l-5.651.599Zm14.824 3.933L13.956 9.346V3.897a1.66 1.66 0 0 0 .916-1.49c0-.908-.723-1.657-1.624-1.657H7.753c-.901 0-1.624.749-1.624 1.657 0 .652.372 1.22.915 1.49v5.45L1.197 19.99a3.571 3.571 0 0 0 .028 3.509c.626 1.094 1.74 1.75 2.984 1.75h12.58c1.245 0 2.359-.658 2.984-1.75a3.56 3.56 0 0 0 .03-3.51Zm-1.235.7a2.117 2.117 0 0 1-.018 2.087 2.008 2.008 0 0 1-1.76 1.035H4.212a2.01 2.01 0 0 1-1.76-1.035 2.118 2.118 0 0 1-.016-2.087l1.84-3.35a8.816 8.816 0 0 0 3.238.442h.002a8.943 8.943 0 0 0 3.772-1.051c1.465-.775 3.067-1.054 4.658-.817l2.624 4.776Z"
    />
  </svg>
);

export const DropDownAnchor: FunctionComponent<
  PropsWithChildren & { contentKey: string }
> = ({ children, contentKey }) => {
  const wrapperRef = useRef<HTMLAnchorElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [dropdown, setDropdown] = useAtom(dropdownAtom);
  return (
    <a
      ref={wrapperRef}
      onMouseEnter={() => {
        setDropdown(() => ({
          visible: true,
          contentKey,
          offsetLeft: wrapperRef.current?.offsetLeft ?? 0,
          targetLeft: (labelRef.current?.clientWidth ?? 0) / 2,
        }));
      }}
      className="flex items-center gap-2 group cursor-pointer hover:opacity-60 text-navy-500"
    >
      <span ref={labelRef}>{children}</span>
      <ChevronDown className="size-4 stroke-[2.5px] group-hover:-scale-y-100 transition-all duration-300" />
    </a>
  );
};

const ServiceItem: FunctionComponent<{
  href: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
}> = ({ href, subtitle, description, icon }) => {
  return (
    <Link
      href={href}
      className="flex overflow-hidden gap-3 items-center lg:hover:bg-slate-50 p-3 pr-12 rounded-sm relative group"
    >
      {icon}
      <div className="overflow-hidden">
        <strong className="text-sm text-navy font-semibold">
          {subtitle}
          {/* <span className="opacity-60 font-medium pl-1">{subtitle}</span> */}
        </strong>

        <p className="text-xs text-navy/80 font-medium whitespace-nowrap">
          {description}
        </p>
      </div>
      <ChevronRight className="size-4 stroke-[2.5px] right-5 lg:group-hover:opacity-100 opacity-0 text-navy/70 absolute lg:group-hover:translate-x-1 transition-all duration-300" />
    </Link>
  );
};
const SolutionItem: FunctionComponent<{
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}> = ({ href, title, description, icon }) => {
  return (
    <Link
      href={href}
      className="flex gap-3 items-center lg:hover:bg-slate-50 p-3 pr-12 rounded-sm relative group whitespace-nowrap"
    >
      <div className="flex items-center text-slate-700">{icon}</div>
      <div>
        <strong className="text-sm text-navy font-semibold">{title}</strong>
        <p className="text-xs text-navy/80 font-medium whitespace-nowrap">
          {description}
        </p>
      </div>
      <ChevronRight className="size-4 stroke-[2.5px] right-5 lg:group-hover:opacity-100 opacity-0 text-navy/70 absolute lg:group-hover:translate-x-1 transition-all duration-300" />
    </Link>
  );
};
const CompanyItem: FunctionComponent<{
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}> = ({ href, title, description, icon }) => {
  return (
    <Link
      href={href}
      className="flex gap-3 items-center lg:hover:bg-slate-50 p-3 pr-12 rounded-sm relative group whitespace-nowrap"
    >
      <div className="flex items-center text-slate-700">{icon}</div>
      <div>
        <strong className="text-sm text-navy font-semibold">{title}</strong>
        <p className="text-xs text-navy/80 font-medium whitespace-nowrap">
          {description}
        </p>
      </div>
      <ChevronRight className="size-4 stroke-[2.5px] right-5 lg:group-hover:opacity-100 opacity-0 text-navy/70 absolute lg:group-hover:translate-x-1 transition-all duration-300" />
    </Link>
  );
};
const ResourceItem: FunctionComponent<{
  href: string;
  title: string;
  description: string;
}> = ({ href, title, description }) => {
  return (
    <Link
      href={href}
      className="flex gap-3 items-center lg:hover:bg-slate-100 p-3 pr-12 rounded-sm relative group whitespace-nowrap"
    >
      <div>
        <strong className="text-sm text-navy font-semibold">{title}</strong>
        <p className="text-xs text-navy/80 font-medium whitespace-nowrap">
          {description}
        </p>
      </div>
      <ChevronRight className="size-4 stroke-[2.5px] right-5 lg:group-hover:opacity-100 opacity-0 text-navy/70 absolute lg:group-hover:translate-x-1 transition-all duration-300" />
    </Link>
  );
};

export const getContentMap = (
  latestArticle: iArticle | null
): Record<string, React.ReactNode> => {
  return {
    services: (
      <>
        <div className="flex flex-col gap-2 p-1 rounded bg-white">
          <span className="text-xs text-navy font-semibold pl-3 pt-3">
            Physical Sampling
          </span>
          <ServiceItem
            href="/services/sample-smart"
            title="Sample Smart"
            subtitle="Performance Sampling"
            description="Hyper-targeted product sampling that guarantees results"
            icon={<SampleSmart className="size-5" />}
          />
          <ServiceItem
            href="/services/home-hub"
            title="Home Hub"
            subtitle="In-Home Usage Testing"
            description="Agile in-home usage testing for deeper consumer insights"
            icon={<Ihut className="size-5" />}
          />
        </div>
        <div className="flex flex-col gap-2 p-1 rounded bg-white mt-1">
          <span className="text-xs text-navy font-semibold pl-3 pt-3">
            Digital Insights
          </span>
          <ServiceItem
            href="/services/fuel-retail-ops"
            title="Brand Tracker 360"
            subtitle="Brand Health Reporting"
            description="The ultimate brand tracker, at the lowest price"
            icon={<BrandTracker className="size-5" />}
          />
          <ServiceItem
            href="/services/creative-design"
            title="Validate Now"
            subtitle="Bespoke Research"
            description="Fast, cost effective consumer insights on any topic"
            icon={<ValidateNow className="size-5" />}
          />
        </div>
      </>
    ),
    solutions: (
      <div className="flex flex-col gap-2 p-1 rounded bg-white">
        <SolutionItem
          href="/solutions/win-new-shoppers"
          title="Win New Shoppers"
          description="Improve rate-of-sale and acquire new shoppers"
          icon={<Cart className="size-5 text-amber-500" />}
        />
        <SolutionItem
          href="/solutions/grow-awareness"
          title="Grow Awareness"
          description="Generate word-of-mouth and authentic social sharing"
          icon={<Announcement className="size-5 text-sky-500" />}
        />
        <SolutionItem
          href="/solutions/track-brand-health"
          title="Track Brand Health"
          description="Analyse the health of your brand and its competitors"
          icon={<Dashboard className="size-5 text-fuchsia-600" />}
        />
        <SolutionItem
          href="/solutions/consumer-insights"
          title="Gather Consumer Insights"
          description="Enable data-driven decision making with deep insights on any topic"
          icon={<ChatGroup className="size-5 text-emerald-500" />}
        />
        <SolutionItem
          href="/solutions/retail-listings"
          title="Secure Retail Listings"
          description="Build the ultimate sell-in story and grow retail distribution"
          icon={<Book className="size-5 text-rose-500" />}
        />
        <SolutionItem
          href="/solutions/ratings-reviews"
          title="Collect Ratings & Reviews"
          description="Stack genuine ratings & reviews for conversion optimisation"
          icon={<ClickTarget className="size-5 text-indigo-500" />}
        />
        <SolutionItem
          href="/solutions/test-products"
          title="Test Products & Concepts"
          description="Test NPD and validate assumptions around innovation"
          icon={<Deliver className="size-5 text-green-500" />}
        />
        <SolutionItem
          href="/solutions/mailing-list"
          title="Expand Mailing List & CRM"
          description="Drive GDPR mailing list opt-ins and expand your CRM"
          icon={<Mail className="size-5 text-cyan-500" />}
        />
      </div>
    ),
    company: (
      <div className="flex flex-col gap-2 p-1 rounded bg-white">
        <CompanyItem
          href="/company/platform"
          title="Our Platform"
          description="Explore the tech behind our platform"
          icon={<DesktopSolid className="size-5" />}
        />
        <CompanyItem
          href="/company/community"
          title="Our Community"
          description="Uncover the magic that powers Triyit"
          icon={<EarthSolid className="size-5" />}
        />
        <CompanyItem
          href="/company/culture"
          title="Our Team"
          description="Meet our wonderful team"
          icon={<UsersSolid className="size-5" />}
        />
      </div>
    ),
    resources: (
      <>
        <div className="flex flex-col gap-2 p-1">
          <ResourceItem
            href="/case-studies"
            title="Case Studies"
            description="Dive into the results from real campaigns"
          />
          <ResourceItem
            href="/articles"
            title="Blog Articles"
            description="Keep up to date with company news and blog articles"
          />
        </div>
        {latestArticle && (
          <Link
            href={`/articles/${latestArticle.slug}`}
            className="flex flex-col gap-2 p-1 rounded-sm bg-white group hover:bg-slate-100 transition-all duration-300"
          >
            <div className="flex flex-col gap-0.5 px-3 py-2">
              <strong className="text-sm text-navy font-semibold group-hover:underline transition-all duration-300">
                {latestArticle.title}
              </strong>
              <p className="text-xs text-navy/80 font-medium transition-all duration-300 line-clamp-1">
                {latestArticle.summary}
              </p>
            </div>
          </Link>
        )}
      </>
    ),
  };
};

export const Dropdown: FunctionComponent<{
  latestArticle: iArticle | null;
}> = ({ latestArticle }) => {
  const [dimensions, setDimensions] = useState<{
    width: number;
    height: number;
  }>({ width: 0, height: 0 });
  const [dropdown] = useAtom(dropdownAtom);
  const contentRefs = useRef<{ [key: string]: HTMLDivElement }>({});
  const contentMap = useMemo(() => {
    return getContentMap(latestArticle);
  }, [latestArticle]);
  const content = contentMap[dropdown.contentKey];

  useLayoutEffect(() => {
    const ref = contentRefs.current[dropdown.contentKey];
    if (ref) {
      setDimensions({ width: ref.clientWidth, height: ref.clientHeight });
    }
  }, [dropdown.contentKey]);

  const { offsetLeft, targetLeft, offsetTop } = useMemo((): {
    offsetLeft: number;
    offsetTop: number;
    targetLeft: number;
  } => {
    if (typeof window === "undefined") {
      return {
        offsetLeft: 0,
        offsetTop: 0,
        targetLeft: 0,
      };
    }
    const {
      left: headerLeft,
      top: headerTop,
      height: headerHeight,
    } = getDocument()
      ?.getElementById("header-content")
      ?.getBoundingClientRect() ?? {
      left: 0,
      width: 0,
      top: 0,
      height: 0,
    };

    // get the left offset based on centering
    const targetOffsetLeft =
      dropdown.targetLeft + dropdown.offsetLeft - dimensions.width / 2;
    const offsetLeft = Math.min(Math.max(targetOffsetLeft, headerLeft));

    return {
      offsetLeft,
      offsetTop: Math.max(0, headerTop + headerHeight - 16),
      targetLeft: dropdown.targetLeft + dropdown.offsetLeft - offsetLeft,
    };
  }, [dropdown.offsetLeft, dimensions.width, dropdown.contentKey]);

  const activeIndex = Object.keys(contentMap).indexOf(dropdown.contentKey);
  if (!content) return null;
  return (
    <div
      key={offsetTop}
      className={cn(
        "fixed transition-all duration-320 bg-slate-50 overflow-hidden p-1 right-0 w-40 rounded-md shadow-xl",
        dropdown.visible
          ? "visible opacity-100 pointer-events-auto"
          : "invisible opacity-0 pointer-events-none"
      )}
      style={{
        width: Math.round(dimensions.width),
        height: Math.round(dimensions.height),
        left: Math.round(offsetLeft),
        top: Math.round(offsetTop),
      }}
    >
      <div
        style={{
          left: targetLeft,
          transform: `translate(-50%, -50%) rotate(45deg)`,
        }}
        className="size-3 bg-slate-50 rounded-xs absolute top-0 left-0 transition-all duration-320"
      ></div>
      {Object.entries(contentMap).map(([key, value], index) => {
        return (
          <div
            key={key}
            className={cn(
              "absolute top-0 left-0 transition-all duration-320 p-1",
              index < activeIndex && "-translate-x-24",
              index > activeIndex && "translate-x-24",
              index === activeIndex && dropdown.visible
                ? "opacity-100 pointer-events-auto visible"
                : "opacity-0 pointer-events-none invisible"
            )}
            ref={(el) => {
              contentRefs.current[key] = el as HTMLDivElement;
            }}
          >
            {value}
          </div>
        );
      })}
    </div>
  );
};

export default Dropdown;
