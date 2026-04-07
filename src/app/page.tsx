"use client";

import { useState } from "react";
import LandingV1 from "./page-v1";
import LandingV2 from "./page-v2";
import LandingV3 from "./page-v3";

const versions = [
  { key: "v1", label: "V1 - Original", desc: "Sharp edges, aperture visual, editorial" },
  { key: "v2", label: "V2 - Medical", desc: "Rounded cards, blue sidebars, floating badges" },
  { key: "v3", label: "V3 - Radial", desc: "Full-viewport hero, centered, minimal" },
] as const;

type Version = (typeof versions)[number]["key"];

const componentMap: Record<Version, React.ComponentType> = {
  v1: LandingV1,
  v2: LandingV2,
  v3: LandingV3,
};

export default function Home() {
  const [active, setActive] = useState<Version>("v3");

  const ActiveComponent = componentMap[active];

  return (
    <>
      {/* Floating version switcher */}
      <div className="fixed top-20 right-4 z-[999] flex flex-col gap-1 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-bone-blue p-2 max-w-[220px]">
        <p className="text-[10px] font-bold tracking-widest uppercase text-steel px-3 pt-1 pb-1.5">
          Design version
        </p>
        {versions.map((v) => (
          <button
            key={v.key}
            onClick={() => setActive(v.key)}
            className={`text-left px-3 py-2 rounded-xl text-sm transition-all cursor-pointer ${
              active === v.key
                ? "bg-lapis text-white font-semibold"
                : "text-near-black hover:bg-ice"
            }`}
          >
            <span className="block font-semibold text-[13px]">{v.label}</span>
            <span className={`block text-[11px] mt-0.5 ${active === v.key ? "text-white/70" : "text-steel"}`}>
              {v.desc}
            </span>
          </button>
        ))}
      </div>

      {/* Render active version */}
      <ActiveComponent />
    </>
  );
}
