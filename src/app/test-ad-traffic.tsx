"use client";

import AdTrafficDialog from "./components/AdTrafficDialog";
import { useAdTraffic } from "./hooks/useAdTraffic";

export default function TestAdTraffic() {
  const {
    isPaidAdTraffic,
    showDialog,
    handleCloseDialog,
    handleSelectB2C,
    handleSelectB2B,
  } = useAdTraffic();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold mb-4">Ad Traffic Test</h1>
      <p>Is paid ad traffic: {isPaidAdTraffic ? "Yes" : "No"}</p>
      <p>Show dialog: {showDialog ? "Yes" : "No"}</p>

      <div className="space-y-2">
        <button
          onClick={() =>
            (window.location.href = "?utm_source=google&utm_medium=cpc")
          }
          className="block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Test with UTM parameters
        </button>

        <button
          onClick={() => (window.location.href = "?funnel=true")}
          className="block px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Test with funnel parameter
        </button>
      </div>

      <AdTrafficDialog
        isOpen={showDialog}
        onClose={handleCloseDialog}
        onSelectB2C={handleSelectB2C}
        onSelectB2B={handleSelectB2B}
      />
    </div>
  );
}
