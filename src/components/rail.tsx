import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeftOutline18, ArrowRightOutline18 } from "./icons";
import { IconButton } from "./ui";

/** Native horizontal scroller (snap + touch) with arrow controls that know when they're at an edge. */
export function useRail<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [edges, setEdges] = useState({ prev: false, next: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ prev: el.scrollLeft > 4, next: el.scrollLeft < max - 4 });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      ro.disconnect();
    };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap || "24") || 24;
    el.scrollBy({ left: dir * ((first?.offsetWidth ?? el.clientWidth) + gap), behavior: "smooth" });
  };

  return { ref, edges, prev: () => step(-1), next: () => step(1) };
}

export function RailArrows({ edges, prev, next, label }: { edges: { prev: boolean; next: boolean }; prev: () => void; next: () => void; label: string }) {
  return (
    <div className="flex gap-3">
      <IconButton label={`Previous ${label}`} tone="sand" onClick={prev} disabled={!edges.prev}>
        <ArrowLeftOutline18 />
      </IconButton>
      <IconButton label={`Next ${label}`} tone="ink" onClick={next} disabled={!edges.next}>
        <ArrowRightOutline18 />
      </IconButton>
    </div>
  );
}

/** The translucent court-line wave from the Figma (Vector 1), drawn on scroll. */
export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute top-[197px] left-[-3.82%] h-auto w-[108.17%] ${className}`}
      viewBox="0 0 1557.62 946.92"
      fill="none"
      aria-hidden="true"
    >
      <path
        data-draw
        d="M21.9203 925C29.1203 917.8 134.92 818 167.92 688.5C200.92 559 465.666 618.494 555.42 532C653.831 437.164 514.25 260.015 631.92 190.5C695.812 152.755 752.735 196.923 820.42 166.5C860.927 148.293 874.571 122.103 914.42 102.5C1096.73 12.8183 1267.22 359.52 1419.92 225.5C1491.39 162.77 1527.42 7.00018 1527.42 7.00018"
        strokeWidth="62"
        stroke="white"
        strokeOpacity="0.14"
      />
    </svg>
  );
}
