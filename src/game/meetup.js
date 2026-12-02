const dayMs = 86_400_000;

export function daysUntilMeetup(date, today = new Date()) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const target = new Date(date + "T00:00:00Z");
  if (!Number.isFinite(target.getTime()) || target.toISOString().slice(0, 10) !== date) return null;

  // Compare local calendar labels on a uniform UTC timeline for DST-safe day counts.
  const localDay = new Date(0);
  localDay.setUTCFullYear(today.getFullYear(), today.getMonth(), today.getDate());
  return (target - localDay) / dayMs;
}
