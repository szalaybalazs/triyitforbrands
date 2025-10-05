"use client";

import { useAdTraffic } from "../hooks/useAdTraffic";
import AdTrafficDialog from "./AdTrafficDialog";

interface AdTrafficProviderProps {
  children: React.ReactNode;
}

export default function AdTrafficProvider({
  children,
}: AdTrafficProviderProps) {
  const { showDialog, handleCloseDialog, handleSelectB2C, handleSelectB2B } =
    useAdTraffic();

  return (
    <>
      {children}
      <AdTrafficDialog
        isOpen={showDialog}
        onClose={handleCloseDialog}
        onSelectB2C={handleSelectB2C}
        onSelectB2B={handleSelectB2B}
      />
    </>
  );
}
