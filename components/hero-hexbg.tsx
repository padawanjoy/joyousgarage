"use client";

import { useEffect, useRef } from "react";

const TIERS = ["tier-recess", "tier-deep"] as const;
const FILL_RATE = 0.25;
const HEX_SIZE = 36;
const HEX_W = HEX_SIZE * 2;
const HEX_H = HEX_SIZE * Math.sqrt(3);
const COL_SP = HEX_SIZE * 1.5;
const ROW_SP = HEX_H;

export function HeroHexBg() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    function build() {
      container!.innerHTML = "";
      const { width, height } = container!.getBoundingClientRect();
      const cols = Math.ceil(width / COL_SP) + 2;
      const rows = Math.ceil(height / ROW_SP) + 2;
      const frag = document.createDocumentFragment();
      for (let c = -1; c < cols; c++) {
        for (let r = -1; r < rows; r++) {
          if (Math.random() > FILL_RATE) continue;
          const yOffset = c % 2 !== 0 ? ROW_SP / 2 : 0;
          const div = document.createElement("div");
          div.className = `hex ${TIERS[(Math.random() * TIERS.length) | 0]}`;
          div.style.left = `${c * COL_SP - HEX_W / 2}px`;
          div.style.top = `${r * ROW_SP - HEX_H / 2 + yOffset}px`;
          div.style.width = `${HEX_W}px`;
          div.style.height = `${HEX_H}px`;
          frag.appendChild(div);
        }
      }
      container!.appendChild(frag);
    }

    build();

    let resizeT: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (resizeT) clearTimeout(resizeT);
      resizeT = setTimeout(build, 180);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (resizeT) clearTimeout(resizeT);
    };
  }, []);

  return <div className="hex-bg" ref={ref} aria-hidden />;
}
