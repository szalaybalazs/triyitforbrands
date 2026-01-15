import Image from "next/image";
import Button from "@/app/components/generic/Button";
import Input from "@/app/components/generic/Input";
import BrandTracker from "@/app/logos/BrandTracker";
import Ihut from "@/app/logos/Ihut";
import SampleSmart from "@/app/logos/SampleSmart";
import ValidateNow from "@/app/logos/ValidateNow";

interface DemoFormProps {
  inModal?: boolean;
}

export default function DemoForm({ inModal = false }: DemoFormProps) {
  return (
    <div
      className={`w-full max-w-3xl relative ${inModal ? "rounded-lg shadow-xl bg-white" : "rounded-none shadow-none"}`}
    >
      <div className="space-y-4 p-6">
        <div className="text-center mb-4">
          <h4 className="text-3xl font-semibold text-navy">Get started</h4>
          <p className="text-gray-600 text-xl">
            Tell us a little about yourself, and our sales team will be in touch
            shortly.
          </p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="email" className="font-medium mb-1 text-navy">
              Business email <span className="text-red-500">*</span>
            </label>
            <Input
              id="email"
              type="email"
              placeholder="johnsmith@company.com"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="company" className="font-medium mb-1 text-navy">
              Company name <span className="text-red-500">*</span>
            </label>
            <Input
              id="company"
              type="text"
              placeholder="Your company"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="firstName" className="font-medium mb-1 text-navy">
              First name <span className="text-red-500">*</span>
            </label>
            <Input id="firstName" type="text" placeholder="John" required />
          </div>

          <div className="flex flex-col">
            <label htmlFor="lastName" className="font-medium mb-1 text-navy">
              Last name <span className="text-red-500">*</span>
            </label>
            <Input id="lastName" type="text" placeholder="Smith" required />
          </div>

          <div className="flex flex-col">
            <label htmlFor="title" className="font-medium mb-1 text-navy">
              Job title <span className="text-red-500">*</span>
            </label>
            <Input id="title" type="text" placeholder="CEO" required />
          </div>

          <div className="flex flex-col">
            <label htmlFor="phone" className="font-medium mb-1 text-navy">
              Phone number <span className="text-red-500">*</span>
            </label>
            <Input
              id="phone"
              type="tel"
              placeholder="+44 20 1234 5678"
              required
            />
          </div>

          <div className="flex flex-col md:col-span-2 pt-6">
            <div className="flex flex-col md:col-span-2 space-y-6">
              <h6 className="text-lg font-semibold text-navy">
                Please select the product(s) in which you have an interest:{" "}
                <span className="text-red-500">*</span>
              </h6>

              <div className="flex justify-center gap-4">
                <label className="relative cursor-pointer">
                  <input
                    type="checkbox"
                    name="productInterest"
                    value="Performance Sampling"
                    className="peer sr-only"
                  />
                  <div className="p-4 rounded-lg text-center text-navy hover:border-brand-300 border-1 border-transparent   peer-checked:bg-brand/20  flex flex-col items-center">
                    <Image
                      src="/assets/form/Sampling.svg"
                      alt="Performance Sampling"
                      width={120}
                      height={120}
                      className="size-32 object-contain"
                    />
                    <span className="text-sm">Performance Sampling</span>
                  </div>
                </label>
                <label className="relative cursor-pointer">
                  <input
                    type="checkbox"
                    name="productInterest"
                    value="IHUT / Product Testing"
                    className="peer sr-only"
                  />
                  <div className="p-4 rounded-lg text-center text-navy hover:border-brand-300 border-1 border-transparent   peer-checked:bg-brand/20  flex flex-col items-center">
                    <Image
                      src="/assets/form/ValidateNow.png"
                      alt="IHUT / Product Testing"
                      width={120}
                      height={120}
                      className="size-32 object-contain"
                    />
                    <span className="text-sm">IHUT / Product Testing</span>
                  </div>
                </label>
                <label className="relative cursor-pointer">
                  <input
                    type="checkbox"
                    name="productInterest"
                    value="Brand Health Reporting"
                    className="peer sr-only"
                  />
                  <div className="p-4 rounded-lg text-center text-navy hover:border-brand-300 border-1 border-transparent   peer-checked:bg-brand/20  flex flex-col items-center">
                    <Image
                      src="/assets/form/BrandTracker.png"
                      alt="Brand Health Reporting"
                      width={120}
                      height={120}
                      className="size-32 object-contain"
                    />
                    <span className="text-sm">Brand Health Reporting</span>
                  </div>
                </label>
                <label className="relative cursor-pointer">
                  <input
                    type="checkbox"
                    name="productInterest"
                    value="Bespoke Research"
                    className="peer sr-only"
                  />
                  <div className="p-4 rounded-lg text-center text-navy hover:border-brand-300 border-1 border-transparent   peer-checked:bg-brand/20  flex flex-col items-center">
                    <Image
                      src="/assets/form/Bespoke.svg"
                      alt="Bespoke Research"
                      width={120}
                      height={120}
                      className="size-32 object-contain"
                    />
                    <span className="text-sm">Bespoke Research</span>
                  </div>
                </label>
              </div>
            </div>
          </div>
          <div className="flex justify-center md:col-span-2 text-center mt-4 mb-2">
            <Button appearance="primary" type="button">
              Contact us
            </Button>
          </div>
        </form>
      </div>
      <div
        className={`flex flex-col gap-4 bg-brand ${inModal ? "rounded-b-lg" : ""}`}
      >
        <div className="rounded-lg p-4">
          <h6 className="font-semibold text-slate-50 mb-2">
            Want to receive awesome product samples as a customer?
          </h6>

          <a
            href="https://triyit.co.uk/"
            className="text-slate-50 font-medium hover:text-navy-800 hover:underline transition-colors"
          >
            Join Triyit as a Customer
          </a>
        </div>
      </div>
    </div>
  );
}
