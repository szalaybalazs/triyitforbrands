import Link from "next/link";
import DemoForm from "@/app/components/DemoForm";

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-3xl mb-4">
        <Link href="/" className="text-navy hover:underline">
          &larr; Back to Home
        </Link>
      </div>
      <DemoForm />
    </div>
  );
}
