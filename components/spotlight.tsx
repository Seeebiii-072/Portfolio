"use client";

import { useEffect } from "react";

export function Spotlight() {
  useEffect(() => {
    const update = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", update);
    return () => window.removeEventListener("pointermove", update);
  }, []);

  return <div className="spotlight hidden md:block" aria-hidden />;
}
