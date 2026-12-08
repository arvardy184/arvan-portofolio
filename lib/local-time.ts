export function formatMalangTime(now: Date = new Date()): string {
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(now);
  return `${formatted} in Malang`;
}
