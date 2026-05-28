"use client";

import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  SiPython, SiPytorch, SiTensorflow, SiScikitlearn, SiMlflow, SiWeightsandbiases,
  SiDocker, SiStreamlit, SiPolars, SiDuckdb, SiPostgresql, SiFastapi, SiMinio, SiDbt,
  SiPandas, SiNumpy, SiReact, SiVercel, SiApachekafka, SiGit,
} from "react-icons/si";

const ICONS: IconType[] = [
  SiPython, SiPytorch, SiTensorflow, SiScikitlearn, SiMlflow, SiWeightsandbiases,
  SiDocker, SiStreamlit, SiPolars, SiDuckdb, SiPostgresql, SiFastapi, SiMinio, SiDbt,
  SiPandas, SiNumpy, SiReact, SiVercel, SiApachekafka, SiGit,
];

function lcg(seed: number) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 0x100000000; };
}

const ICON_S = 60;

interface Drop { x: number; landY: number; rot: number; dur: number; negDelay: number; }

function buildDrops(h: number): { drops: Drop[]; css: string } {
  const rand = lcg(53);
  const n = ICONS.length;

  // Even horizontal distribution with shuffled zone order
  const zones = Array.from({ length: n }, (_, i) => i);
  for (let j = n - 1; j > 0; j--) {
    const k = Math.floor(rand() * (j + 1));
    [zones[j], zones[k]] = [zones[k], zones[j]];
  }
  const zoneW = 96 / n;

  const drops: Drop[] = ICONS.map((_, i) => {
    const dur = 8 + rand() * 4; // 8–12 s cycle per icon
    return {
      x:        1 + zones[i] * zoneW + rand() * zoneW * 0.7,
      landY:    h - ICON_S - 4 - rand() * 120,
      rot:      (rand() - 0.5) * 30,
      dur,
      negDelay: -(rand() * dur), // starts mid-cycle → looks continuous from first load
    };
  });

  // Keyframes: fall → land → bounce → rest → fade → loop
  // No baked-in delays — negative CSS animation-delay handles the stagger
  // Opacity: stays hidden during fall, quick fade-in near landing, long ease-in fade-out
  const css = drops.map(({ landY, rot }, i) => `
    @keyframes rd${i}{
      0%  {transform:translateY(-64px) rotate(0deg);opacity:0;animation-timing-function:cubic-bezier(.4,0,.85,.65)}
      42% {opacity:0}
      52% {transform:translateY(${landY}px) rotate(${rot}deg);opacity:1;animation-timing-function:ease-out}
      57% {transform:translateY(${landY + 9}px) rotate(${rot * 0.6}deg);animation-timing-function:ease-in-out}
      62% {transform:translateY(${landY}px) rotate(${rot}deg);opacity:1}
      74% {opacity:1;animation-timing-function:ease-in}
      100%{transform:translateY(${landY}px) rotate(${rot}deg);opacity:0}
    }
  `).join("");

  return { drops, css };
}

export function TechRain() {
  const ref  = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<{ drops: Drop[]; css: string } | null>(null);

  useEffect(() => {
    if (ref.current) setData(buildDrops(ref.current.clientHeight));
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "absolute", top: 0, left: 0,
        width: "100%", height: "100%",
        overflow: "hidden", pointerEvents: "none", zIndex: 0,
      }}
    >
      {data && (
        <>
          <style>{data.css}</style>
          {data.drops.map(({ x, dur, negDelay }, i) => {
            const Icon = ICONS[i];
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: `calc(${x}% - ${ICON_S / 2}px)`,
                  top: 0,
                  width: ICON_S,
                  height: ICON_S,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  animation: `rd${i} ${dur.toFixed(2)}s linear ${negDelay.toFixed(2)}s infinite`,
                }}
              >
                <Icon size={ICON_S} color="#0A0A0A" />
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}
