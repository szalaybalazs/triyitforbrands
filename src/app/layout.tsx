import AdTrafficProvider from "@/app/components/AdTrafficProvider";
import type { Metadata } from "next";
import { Bebas_Neue, Poppins } from "next/font/google";
import DemoBanner from "./DemoBanner";
import DemoPopup from "./DemoPopup";
import Footer from "./Footer";
import "./globals.css";
import Header from "./Header";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Data Driven In-home Sampling - Triyit for Brands",
  description:
    "Trial, awareness, content, insights and new customers – delivered quickly, safely and cost effectively.",
  openGraph: {
    images: [
      "http://www.triyitforbrands.com/wp-content/uploads/2020/11/New-header-image-for-homepage2-1.png",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${bebasNeue.variable} antialiased`}>
        <AdTrafficProvider>
          <div id="overlay" />
          <Header />
          {children}
          <DemoBanner />
          <DemoPopup />
          <Footer />
        </AdTrafficProvider>
      </body>
    </html>
  );
}
