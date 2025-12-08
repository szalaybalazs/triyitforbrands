"use client";

import { useRouter } from "next/navigation";
import type React from "react";
import { useCallback, useEffect, useRef } from "react";
import ModalPortal from "@/app/components/generic/ModalPortal";

export default function Modal({
  children,
  standalone = false,
}: {
  children: React.ReactNode;
  standalone?: boolean;
}) {
  const overlay = useRef(null);
  const router = useRouter();

  const onDismiss = useCallback(() => {
    router.back();
  }, [router]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  const onClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === overlay.current) {
        onDismiss();
      }
    },
    [onDismiss, overlay],
  );

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismiss();
    },
    [onDismiss],
  );

  useEffect(() => {
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);

  useEffect(() => {
    //dont keep scroll position from home page
    if (standalone) {
      window.scrollTo(0, 0);

      if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
      }
    }
  }, [standalone]);

  // locks scrolling of background when a modal is open
  useEffect(() => {
    if (standalone) return;

    const body = document.body;

    // If body already locked, skip (prevents nesting issues)
    if (body.dataset.locked) return;
    body.dataset.locked = "true";

    const scrollBarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    const prevPaddingRight = body.style.paddingRight;
    const prevOverflow = body.style.overflow;

    if (scrollBarWidth > 0) {
      body.style.paddingRight = `${scrollBarWidth}px`; // keeps layout stable
    }

    body.style.overflow = "hidden";

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPaddingRight;
      delete body.dataset.locked;
    };
  }, [standalone]);

  if (standalone) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        {children}
      </div>
    );
  }

  return (
    <ModalPortal>
      {/** biome-ignore lint/a11y/noStaticElementInteractions: <explanation> */}
      {/** biome-ignore lint/a11y/useKeyWithClickEvents: <explanation> */}
      <div
        ref={overlay}
        className="fixed inset-0 flex items-center justify-center bg-black/50 z-[9999] p-4 overflow-y-auto"
        onClick={onClick}
      >
        <div className="relative w-full max-w-3xl mx-auto">
          <div
            className="max-h-[calc(100vh-2rem)] overflow-y-auto no-scrollbar"
            data-modal-scroll
          >
            {children}
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
