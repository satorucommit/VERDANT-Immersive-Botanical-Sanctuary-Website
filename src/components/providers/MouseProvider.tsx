"use client";

import { useEffect, useRef } from "react";

export function MouseProvider({ children }: { children: React.ReactNode }) {
  const lastMousePos = useRef({ x: 0, y: 0, time: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      // Pixel coordinates
      document.documentElement.style.setProperty("--mouse-x", `${clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${clientY}px`);

      // Normalized coordinates (-1 to 1)
      const normX = (clientX / innerWidth) * 2 - 1;
      const normY = -(clientY / innerHeight) * 2 + 1; // standard webgl/3d coordinates where up is positive
      document.documentElement.style.setProperty("--mouse-x-norm", `${normX}`);
      document.documentElement.style.setProperty("--mouse-y-norm", `${normY}`);

      // Calculate velocity
      const now = performance.now();
      const dt = now - lastMousePos.current.time;
      if (dt > 0) {
        const dx = clientX - lastMousePos.current.x;
        const dy = clientY - lastMousePos.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const velocity = dist / dt;
        
        // Clamp and smooth velocity somewhat
        document.documentElement.style.setProperty("--mouse-velocity", `${Math.min(velocity, 10)}`);
      }

      lastMousePos.current = { x: clientX, y: clientY, time: now };
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return <>{children}</>;
}
