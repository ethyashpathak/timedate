import { useState } from "react";
import { generateCalendarGrid, isSameDay, isDateInRange } from "./utils";

type RangeCalendarProps = {
  startDate: string;
  endDate: string;
  onDateSelect: (date: string, isStart: boolean) => void;
  selectingStart: boolean;
};

export function RangeCalendar({
  startDate,
  endDate,
  onDateSelect,
  selectingStart,
}: RangeCalendarProps) {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth() + 1);

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const grid = generateCalendarGrid(currentYear, currentMonth);

  const handlePrevMonth = () => {
    if (currentMonth === 1) {
      setCurrentMonth(12);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 12) {
      setCurrentMonth(1);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleDayClick = (day: number, isCurrentMonth: boolean) => {
    if (!isCurrentMonth) return;

    const dateStr = `${currentYear}-${String(currentMonth).padStart(2, "0")}-${String(
      day
    ).padStart(2, "0")}`;
    onDateSelect(dateStr, selectingStart);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 w-80">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={handlePrevMonth}
          className="px-3 py-1 hover:bg-gray-100 rounded-md text-gray-700 font-semibold"
        >
          ‹
        </button>
        <div className="text-lg font-semibold text-gray-800">
          {monthNames[currentMonth - 1]} {currentYear}
        </div>
        <button
          onClick={handleNextMonth}
          className="px-3 py-1 hover:bg-gray-100 rounded-md text-gray-700 font-semibold"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
          <div
            key={day}
            className="text-center text-xs font-semibold text-gray-600 py-1"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {grid.map((cell, idx) => {
          const dateStr = `${currentYear}-${String(currentMonth).padStart(
            2,
            "0"
          )}-${String(cell.day).padStart(2, "0")}`;

          const isStart = cell.currentMonth && isSameDay(dateStr, startDate);
          const isEnd = cell.currentMonth && isSameDay(dateStr, endDate);
          const isInRange =
            cell.currentMonth &&
            startDate &&
            endDate &&
            isDateInRange(dateStr, startDate, endDate);

          let className =
            "aspect-square flex items-center justify-center text-sm rounded-md cursor-pointer transition-colors";

          if (!cell.currentMonth) {
            className += " text-gray-300 cursor-default";
          } else if (isStart || isEnd) {
            className += " bg-blue-500 text-white font-semibold";
          } else if (isInRange) {
            className += " bg-blue-100 text-blue-700";
          } else {
            className += " text-gray-700 hover:bg-gray-100";
          }

          return (
            <div
              key={idx}
              className={className}
              onClick={() => handleDayClick(cell.day, cell.currentMonth)}
            >
              {cell.day}
            </div>
          );
        })}
      </div>
    </div>
  );
}
