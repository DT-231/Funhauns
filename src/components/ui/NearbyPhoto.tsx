"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function NearbyPhoto({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLSpanElement>(null);
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    if (!frame.current || !("IntersectionObserver" in window)) {
      setNearby(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearby(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  return (
    <span className="block aspect-2/3" ref={frame}>
      {nearby ? children : <noscript>{children}</noscript>}
    </span>
  );
}
