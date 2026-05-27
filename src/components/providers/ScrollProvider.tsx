"use client";

import { ReactLenis } from "lenis/react";
import { ReactNode } from "react";

export function ScrollProvider({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.05, wheelMultiplier: 0.8, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
