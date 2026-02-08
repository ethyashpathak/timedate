export function clampEpoch(epochMs: number, min?: number, max?: number): number {
  let clamped = epochMs;

  if (min !== undefined) clamped = Math.max(clamped, min);
  if (max !== undefined) clamped = Math.min(clamped, max);

  return clamped;
}

export function normalizeRange(
  start: number,
  end: number,
  min?: number,
  max?: number
) {
  let s = clampEpoch(start, min, max);
  let e = clampEpoch(end, min, max);

  if (e < s) e = s;

  return { start: s, end: e };
}
