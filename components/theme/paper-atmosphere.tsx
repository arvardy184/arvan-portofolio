"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { getMalangSkyPhase } from "@/lib/local-time";

export function PaperAtmosphere() {
  const { resolvedTheme } = useTheme();
  const [lightWash, setLightWash] = useState<string | null>(null);

  useEffect(() => {
    setLightWash(getMalangSkyPhase(new Date()).ambientWashLight);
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
      <div className="paper-grain-overlay" aria-hidden="true" />
    </>
  );
}
