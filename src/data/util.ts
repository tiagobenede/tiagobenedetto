export const fmt = (d: Date) => d.toISOString().slice(0, 10);
// Short stable "commit hash" for log entries
export const hash = (s: string) => {
  let h = 5381;
  for (const c of s) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0;
  return h.toString(16).padStart(6, "0").slice(0, 6);
};
