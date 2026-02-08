import { getZonedParts } from "./conversions";

export function getDSTTransitions(
  year: number,
  timeZone: string
): { spring?: number; fall?: number } {
  const transitions: { spring?: number; fall?: number } = {};

  const startOfYear = Date.UTC(year, 0, 1, 0, 0, 0);
  const endOfYear = Date.UTC(year, 11, 31, 23, 59, 59);

  const startOffset = getUTCOffset(startOfYear, timeZone);

  let lastOffset = startOffset;
  const step = 24 * 60 * 60 * 1000;

  for (let ts = startOfYear; ts <= endOfYear; ts += step) {
    const offset = getUTCOffset(ts, timeZone);

    if (offset !== lastOffset) {
      if (offset > lastOffset && !transitions.spring) {
        transitions.spring = ts;
      } else if (offset < lastOffset && !transitions.fall) {
        transitions.fall = ts;
      }
      lastOffset = offset;
    }
  }

  return transitions;
}

function getUTCOffset(epochMs: number, timeZone: string): number {
  const parts = getZonedParts(epochMs, timeZone);
  const localMs = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second
  );
  return (localMs - epochMs) / (1000 * 60);
}
