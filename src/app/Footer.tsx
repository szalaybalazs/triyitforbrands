"use client";

import { EnvelopeSolid, MapSolid, MobileSolid } from "@mynaui/icons-react";
import Image from "next/image";
import Link from "next/link";
import { FunctionComponent, useEffect, useRef } from "react";
import { Gradient } from "./gradient";

interface iFooterProps {}

const Footer: FunctionComponent<iFooterProps> = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gradientRef = useRef<Gradient | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      // Initialize gradient
      const gradient = new Gradient();
      // @ts-ignore
      gradient.initGradient(canvasRef.current, [
        "#1f1a3d",
        "#2e1065",
        "#172554",
        "#1e1b4b",
      ]);
      gradientRef.current = gradient;

      // Create intersection observer
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // Component is visible, start animation
              gradient.play();
            } else {
              // Component is not visible, pause animation
              gradient.pause();
            }
          });
        },
        {
          threshold: 0.1, // Trigger when 10% of the component is visible
          rootMargin: "0px 0px -10% 0px", // Start animation slightly before component is fully visible
        }
      );

      // Start observing the canvas element
      observerRef.current.observe(canvasRef.current);
    }

    // Cleanup function
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);
  return (
    <>
      <div className="w-full overflow-hidden relative flex flex-col items-center justify-center bg-navy text-white pt-12">
        <canvas
          ref={canvasRef}
          width={3200}
          height={240}
          className="absolute w-full h-full scale-125 left-0 top-0 blur-xl"
        />
        <div className="max-w-screen-lg 2xl:max-w-screen-xl w-full relative z-10 px-6">
          <div className="flex-1 col-span-2 pb-8 lg:pb-0 lg:col-span-1 text-xl font-semibold">
            <Image src="/assets/logo.png" alt="logo" width={128} height={64} />
          </div>
          <div className="gap-4 grid grid-cols-2 md:grid-cols-3 gap-y-8 lg:flex mt-8">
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
            <div className="flex-1 text-sm">
              <strong className="font-semibold">Get in Touch</strong>
              <ul className="flex flex-col gap-1 mt-4">
                <li>
                  <a
                    className="hover:underline opacity-70 hover:opacity-100 flex items-center gap-1"
                    href="tel:02039830939"
                  >
                    <MobileSolid className="size-4" />
                    020 3983 0939
                  </a>
                </li>
                <li>
                  <a
                    className="hover:underline opacity-70 hover:opacity-100 flex items-center gap-1"
                    href="mailto:partners@triyit.co.uk"
                  >
                    <EnvelopeSolid className="size-4" />
                    partners@triyit.co.uk
                  </a>
                </li>
                <li>
                  <a
                    className="hover:underline opacity-70 hover:opacity-100 whitespace-nowrap flex items-start gap-1.5"
                    href="https://maps.app.goo.gl/WhW2s6ZDRTdJRUpg8"
                    target="_blank"
                  >
                    <MapSolid className="size-4 mt-0.5" />
                    Studio 3/1, 84 Miller Street,
                    <br /> Glasgow, G1 1DT
                  </a>
                </li>
                <li>
                  <a
                    className="hover:underline opacity-70 hover:opacity-100 whitespace-nowrap flex items-start gap-1.5"
                    href="https://maps.app.goo.gl/5vVENx5K25yK8uVN7"
                    target="_blank"
                  >
                    <MapSolid className="size-4 mt-0.5" />
                    Scotland House, 58 <br />
                    Victoria Embankment, Temple, <br />
                    London, EC4Y 0DS
                  </a>
                </li>
              </ul>
            </div>
          </div>
          {/* <h2 className="text-[160px] hidden md:block mt-8 font-semibold opacity-20 mask-add">
            TRIYIT
          </h2> */}
        </div>
        <div className="w-full mt-16 flex items-center justify-center bg-blend-color-dodge bg-navy/60 px-6 z-10 text-white py-4 text-sm font-medium">
          <div className="max-w-screen-lg 2xl:max-w-screen-xl mx-auto w-full text-center justify-center flex opacity-70 gap-4">
            <span>
              {new Date().getFullYear()} Triyit® Ltd &middot; All Rights
              Reserved.
            </span>
            &middot;
            <Link
              href="/privacy-policy"
              className="hover:underline font-medium"
            >
              Privacy Policy
            </Link>
            &middot;
            <Link
              href="/terms-and-conditions"
              className="hover:underline font-medium"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
