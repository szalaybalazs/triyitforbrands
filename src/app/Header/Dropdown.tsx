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
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { iArticle } from ".";
import { cn } from "../cn";
import {
  Announcement,
  Book,
  BrandTracker,
  Cart,
  ChatGroup,
  ClickTarget,
  Dashboard,
  Deliver,
  Ihut,
  Mail,
  SampleSmart,
  ValidateNow,
} from "../components/icons";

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
      className="flex items-center gap-2 group cursor-pointer hover:opacity-60 text-white font-semibold"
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

 const el = getDocument()!.getElementById("overlay");
  if (!el) return null;

  return createPortal(
    <div
      key={offsetTop}
      className={cn(
        "fixed transition-all z-50 duration-320 bg-slate-50 overflow-hidden p-1 right-0 w-40 rounded-md shadow-xl",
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
    </div>,
    el
  );
};

export default Dropdown;
