export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month - 1, 1).getDay();
}

export function generateCalendarGrid(
  year: number,
  month: number
): Array<{ day: number; currentMonth: boolean }> {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const daysInPrevMonth = getDaysInMonth(year, month - 1);

  const grid: Array<{ day: number; currentMonth: boolean }> = [];

  for (let i = firstDay - 1; i >= 0; i--) {
    grid.push({ day: daysInPrevMonth - i, currentMonth: false });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    grid.push({ day, currentMonth: true });
  }

  const remainingCells = 42 - grid.length;
  for (let day = 1; day <= remainingCells; day++) {
    grid.push({ day, currentMonth: false });
  }

  return grid;
}

export function isSameDay(date1: string, date2: string): boolean {
  return date1 === date2;
}

export function isDateInRange(
  date: string,
  startDate: string,
  endDate: string
): boolean {
  return date >= startDate && date <= endDate;
}
