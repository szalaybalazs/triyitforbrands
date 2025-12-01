import BrandTracker from "@/app/logos/BrandTracker";
import Ihut from "@/app/logos/Ihut";
import SampleSmart from "@/app/logos/SampleSmart";
import ValidateNow from "@/app/logos/ValidateNow";
import Input from "./Input";

export default function DemoForm() {
  return (
    <div className="bg-white rounded-lg w-full max-w-3xl relative shadow-xl">
      <div className="space-y-4 p-6">
        <div className="text-center mb-4">
          <h4 className="text-xl font-semibold text-navy">Get started</h4>
          <p className="text-gray-600">
            Tell us a little about yourself, and our sales team will be in touch
            shortly.
          </p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="email" className="font-medium mb-1 text-navy">
              Business email <span className="text-red-500">*</span>
            </label>
            <Input id="email" type="email" required />
          </div>

          <div className="flex flex-col">
            <label htmlFor="company" className="font-medium mb-1 text-navy">
              Company name <span className="text-red-500">*</span>
            </label>
            <Input id="company" type="text" required />
          </div>

          <div className="flex flex-col">
            <label htmlFor="firstName" className="font-medium mb-1 text-navy">
              First name <span className="text-red-500">*</span>
            </label>
            <Input id="firstName" type="text" required />
          </div>

          <div className="flex flex-col">
            <label htmlFor="lastName" className="font-medium mb-1 text-navy">
              Last name <span className="text-red-500">*</span>
            </label>
            <Input
              id="lastName"
              type="text"
              className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="title" className="font-medium mb-1 text-navy">
              Job title <span className="text-red-500">*</span>
            </label>
            <Input id="title" type="text" required />
          </div>

          <div className="flex flex-col">
            <label htmlFor="phone" className="font-medium mb-1 text-navy">
              Phone number <span className="text-red-500">*</span>
            </label>
            <Input id="phone" type="tel" required />
          </div>

          <div className="flex flex-col md:col-span-2">
            <div className="flex flex-col md:col-span-2 space-y-6">
              <h6 className="text-lg font-semibold text-navy">
                Please select the product(s) in which you have an interest:{" "}
                <span className="text-red-500">*</span>
              </h6>

              <div>
                <h5 className="font-medium mb-3 text-navy">
                  Physical engagement
                </h5>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <label className="relative cursor-pointer">
                    <input
                      type="checkbox"
                      name="productInterest"
                      value="Performance Sampling"
                      className="peer sr-only"
                    />
                    <div className="p-4 border rounded-lg text-center text-navy hover:border-brand-300 hover:text-brand-400 peer-checked:border-brand-600 peer-checked:text-brand-600 flex flex-col items-center">
                      <SampleSmart className="size-16 mb-2" />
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
                    <div className="p-4 border rounded-lg text-center text-navy hover:border-brand-500 hover:text-brand-600 peer-checked:border-brand-600 peer-checked:text-brand-600 flex flex-col items-center">
                      <Ihut className="size-16 mb-2" />
                      <span className="text-sm">IHUT / Product Testing</span>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <h5 className="font-medium mb-3 text-navy">
                  Digital engagement
                </h5>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <label className="relative cursor-pointer">
                    <input
                      type="checkbox"
                      name="productInterest"
                      value="Brand Health Reporting"
                      className="peer sr-only"
                    />
                    <div className="p-4 border rounded-lg text-center text-navyhover:border-brand-500 hover:text-brand-600 peer-checked:border-brand-600 peer-checked:text-brand-600 flex flex-col items-center">
                      <BrandTracker className="size-16 mb-2" />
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
                    <div className="p-4 border rounded-lg text-center text-navy hover:border-brand-500 hover:text-brand-600 peer-checked:border-brand-600 peer-checked:text-brand-600 flex flex-col items-center">
                      <ValidateNow className="size-16 mb-2" />
                      <span className="text-sm ">Bespoke Research</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>{" "}
          </div>

          <div className="md:col-span-2 text-center mt-4">
            <button
              type="submit"
              className="bg-brand-600 text-white px-6 py-2 rounded hover:bg-brand-700"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
      <div className="flex flex-col gap-4 bg-brand rounded-b-lg">
        <div className="rounded-lg p-4">
          <h6 className="font-semibold text-navy-900 mb-2">
            Want to receive awesome product samples as a customer?
          </h6>

          <p className="text-navy-700 mb-2">Join using the link below</p>

          <a
            href="https://triyit.co.uk/"
            className="text-white font-medium hover:text-navy-800 hover:underline transition-colors"
          >
            Join Triyit as a Customer
          </a>
        </div>
      </div>
    </div>
  );
}
