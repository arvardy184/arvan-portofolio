export type MalangSkyPhase = {
  hour: number;
  phase: "dawn" | "morning" | "afternoon" | "golden dusk" | "night";
  skyGradient: string;
  orbColor: string;
  orbX: number;
  orbY: number;
  ambientWashLight: string;
};

export function formatMalangTime(now: Date = new Date()): string {
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(now);
  return `${formatted} in Malang`;
}

export function getMalangHour(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    hour: "numeric",
    hour12: false,
  }).formatToParts(now);
  const hourStr = parts.find((p) => p.type === "hour")?.value ?? "12";
  const parsed = Number.parseInt(hourStr, 10);
  return Number.isNaN(parsed) ? 12 : parsed % 24;
}

export function getMalangSkyPhase(now: Date = new Date()): MalangSkyPhase {
  const hour = getMalangHour(now);

  if (hour >= 5 && hour < 8) {
    return {
      hour,
      phase: "dawn",
      skyGradient: "linear-gradient(180deg, #5F799E 0%, #E8A57B 100%)",
      orbColor: "#FFD199",
      orbX: 5,
      orbY: 8,
      ambientWashLight:
        "radial-gradient(680px circle at 85% 0%, rgba(232, 165, 123, 0.24), transparent 70%)",
    };
  }

  if (hour >= 8 && hour < 16) {
    return {
      hour,
      phase: hour < 12 ? "morning" : "afternoon",
      skyGradient: "linear-gradient(180deg, #6BA6D6 0%, #D8E8F2 100%)",
      orbColor: "#FFF7D6",
      orbX: 11,
      orbY: 3,
      ambientWashLight:
        "radial-gradient(680px circle at 85% 0%, rgba(255, 214, 153, 0.28), transparent 70%)",
    };
  }

  if (hour >= 16 && hour < 19) {
    return {
      hour,
      phase: "golden dusk",
      skyGradient: "linear-gradient(180deg, #4B4E78 0%, #DF744A 100%)",
      orbColor: "#FFB076",
      orbX: 17,
      orbY: 8,
      ambientWashLight:
        "radial-gradient(680px circle at 85% 0%, rgba(223, 116, 74, 0.22), transparent 70%)",
    };
  }

  return {
    hour,
    phase: "night",
    skyGradient: "linear-gradient(180deg, #121829 0%, #27324A 100%)",
    orbColor: "#DCE6F7",
    orbX: 15,
    orbY: 4,
    ambientWashLight:
      "radial-gradient(680px circle at 85% 0%, rgba(160, 180, 225, 0.16), transparent 70%)",
  };
}
