

export type DateParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
};

export function getZonedParts(epochMs: number, timeZone: string): DateParts {
  const dtf = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = dtf.formatToParts(new Date(epochMs));

  const map: Record<string, number> = {};
  for (const p of parts) {
    if (p.type !== "literal") map[p.type] = Number(p.value);
  }

  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour: map.hour,
    minute: map.minute,
    second: map.second,
  };
}

export function epochToDateString(epochMs: number, timeZone: string): string {
  const p = getZonedParts(epochMs, timeZone);
  return `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
}

export function epochToTimeString(epochMs: number, timeZone: string): string {
  const p = getZonedParts(epochMs, timeZone);
  return `${String(p.hour).padStart(2, "0")}:${String(p.minute).padStart(2, "0")}`;
}

export function zonedDateTimeToEpoch(
  dateStr: string,
  timeStr: string,
  timeZone: string
): number | null {
  if (!dateStr || !timeStr) return null;

  const [year, month, day] = dateStr.split("-").map(Number);
  const [hour, minute] = timeStr.split(":").map(Number);

  if (
    Number.isNaN(year) ||
    Number.isNaN(month) ||
    Number.isNaN(day) ||
    Number.isNaN(hour) ||
    Number.isNaN(minute)
  ) {
    return null;
  }

  let guess = Date.UTC(year, month - 1, day, hour, minute, 0);

  for (let i = 0; i < 5; i++) {
    const parts = getZonedParts(guess, timeZone);

    const diffMinutes =
      (parts.year - year) * 525600 +
      (parts.month - month) * 43200 +
      (parts.day - day) * 1440 +
      (parts.hour - hour) * 60 +
      (parts.minute - minute);

    if (diffMinutes === 0) {
      return guess;
    }

    guess -= diffMinutes * 60 * 1000;
  }

  return null;
}
