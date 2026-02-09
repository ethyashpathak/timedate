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
    <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl shadow-2xl p-6 md:p-8 w-full mx-auto">
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <button
          onClick={handlePrevMonth}
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 text-slate-700 font-black text-xl md:text-2xl shadow-md hover:shadow-lg transition-all hover:scale-110 active:scale-95"
        >
          ‹
        </button>
        <div className="text-xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
          {monthNames[currentMonth - 1]} {currentYear}
        </div>
        <button
          onClick={handleNextMonth}
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 text-slate-700 font-black text-xl md:text-2xl shadow-md hover:shadow-lg transition-all hover:scale-110 active:scale-95"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 md:gap-3 mb-3 md:mb-4">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div
            key={day}
            className="text-center text-xs md:text-sm font-black text-slate-500 uppercase tracking-wider py-1 md:py-2"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 md:gap-3">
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

          const isToday = cell.currentMonth && isSameDay(dateStr, today.toISOString().split('T')[0]);

          let className =
            "aspect-square flex items-center justify-center text-sm md:text-base font-bold rounded-xl md:rounded-2xl cursor-pointer transition-all duration-200";

          if (!cell.currentMonth) {
            className += " text-slate-300 cursor-default opacity-40";
          } else if (isStart) {
            className += " bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg md:scale-110 ring-2 md:ring-4 ring-blue-200";
          } else if (isEnd) {
            className += " bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg md:scale-110 ring-2 md:ring-4 ring-purple-200";
          } else if (isInRange) {
            className += " bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-700 shadow-md";
          } else if (isToday) {
            className += " bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-700 ring-1 md:ring-2 ring-emerald-300 hover:ring-emerald-400 md:hover:scale-110 hover:shadow-lg";
          } else {
            className += " text-slate-700 hover:bg-gradient-to-br hover:from-slate-100 hover:to-slate-200 md:hover:scale-110 hover:shadow-md";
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

      <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t-2 border-slate-200">
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-xs md:text-sm">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 md:w-6 md:h-6 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-md"></div>
            <span className="font-bold text-slate-700">Start Date</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 md:w-6 md:h-6 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-md"></div>
            <span className="font-bold text-slate-700">End Date</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 md:w-6 md:h-6 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 shadow-md"></div>
            <span className="font-bold text-slate-700">In Range</span>
          </div>
        </div>
      </div>
    </div>
  );
}