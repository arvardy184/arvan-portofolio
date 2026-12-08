"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { getMalangSkyPhase } from "@/lib/local-time";

export function PaperAtmosphere() {
  const { resolvedTheme } = useTheme();
  const [lightWash, setLightWash] = useState<string | null>(null);
  const [bloomKey, setBloomKey] = useState<number>(0);

  useEffect(() => {
    setLightWash(getMalangSkyPhase(new Date()).ambientWashLight);

    function onBloom() {
      setBloomKey((k) => k + 1);
    }

    window.addEventListener("arvan:lamp-bloom", onBloom);
    return () => window.removeEventListener("arvan:lamp-bloom", onBloom);
  }, []);

  const dynamicStyle =
    resolvedTheme !== "dark" && lightWash
      ? { backgroundImage: lightWash }
      : undefined;

  return (
    <>
      <div
        className="paper-lamp-glow"
        style={dynamicStyle}
        aria-hidden="true"
      />
      {bloomKey > 0 && (
        <div
          key={bloomKey}
          className="lamp-filament-bloom"
          aria-hidden="true"
        />
      )}
      <div className="paper-grain-overlay" aria-hidden="true" />
    </>
  );
}
