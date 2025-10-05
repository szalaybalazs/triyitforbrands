import AdTrafficProvider from "@/app/components/AdTrafficProvider";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Footer from "./Footer";
import "./globals.css";
import Header from "./Header";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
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
      <body className={` ${poppins.variable} antialiased`}>
        <AdTrafficProvider>
          <Header />
          {children}
          <Footer />
          <div id="overlay" />
        </AdTrafficProvider>
      </body>
    </html>
  );
}
