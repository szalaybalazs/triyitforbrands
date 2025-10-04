import Image from "next/image";
import Link from "next/link";
import { FunctionComponent } from "react";

interface iFooterProps {}

const Footer: FunctionComponent<iFooterProps> = () => {
  return (
    <>
      <div className="w-full flex items-center justify-center px-6 bg-navy text-white pt-12 pb-16">
        <div className="max-w-screen-lg 2xl:max-w-screen-2xl mx-auto w-full">
          <div className="gap-4 grid grid-cols-2 lg:flex">
            <div className="flex-1 col-span-2 pb-8 lg:pb-0 lg:col-span-1 text-xl font-semibold">
              <Image
                src="/assets/logo.png"
                alt="logo"
                width={128}
                height={64}
              />
            </div>
            <div className="flex-1 text-sm">
              <strong className="font-semibold">Services</strong>
              <ul className="flex flex-col gap-1 mt-4">
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/services/sample-smart"
                  >
                    Sample Smart
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/services/home-hub"
                  >
                    Home Hub
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/services/brand-tracker-360"
                  >
                    Brand Tracker 360
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/services/validate-now"
                  >
                    Validate Now
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex-1 text-sm">
              <strong className="font-semibold">Solutions</strong>
              <ul className="flex flex-col gap-1 mt-4">
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/solutions/win-new-shoppers"
                  >
                    Win New Shoppers
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/solutions/grow-awareness"
                  >
                    Grow Awareness
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/solutions/track-brand-health"
                  >
                    Track Brand Health
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/solutions/consumer-insights"
                  >
                    Consumer Insights
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/solutions/retail-listings"
                  >
                    Retail Listings
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/solutions/ratings-reviews"
                  >
                    Ratings & Reviews
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/solutions/test-products"
                  >
                    Test Products
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex-1 text-sm">
              <strong className="font-semibold">Company</strong>
              <ul className="flex flex-col gap-1 mt-4">
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/company/our-platform"
                  >
                    Our Platform
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/company/our-community"
                  >
                    Our Community
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/company/our-team"
                  >
                    Our Team
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex-1 text-sm">
              <strong className="font-semibold">Resources</strong>
              <ul className="flex flex-col gap-1 mt-4">
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/resources/case-studies"
                  >
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:underline opacity-70 hover:opacity-100"
                    href="/resources/blog-articles"
                  >
                    Blog Articles
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          {/* <h2 className="text-[160px] hidden md:block mt-8 font-bold opacity-20 mask-add">
            TRIYIT
          </h2> */}
        </div>
      </div>
      <div
        className="w-full flex items-center justify-center px-6 bg-navy text-white py-4 text-sm font-semibold"
        style={{ filter: "brightness(0.72)" }}
      >
        <div className="max-w-screen-lg 2xl:max-w-screen-2xl mx-auto w-full text-center opacity-70">
          Triyit ® All Rights Reserved.
        </div>
      </div>
    </>
  );
};

export default Footer;
