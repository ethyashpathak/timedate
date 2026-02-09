import { useState, useRef, useEffect, useMemo } from "react";
import type { DateTimeRangePickerProps, InstantRange } from "./types";
import { DEFAULT_TIMEZONE } from "../constants/constants";
import {
  epochToDateString,
  epochToTimeString,
  zonedDateTimeToEpoch,
} from "../utils/conversions";
import { clampEpoch } from "../utils/constraints";
import { TimeZoneSelect } from "./TimeZoneSelect";
import { DateField } from "./DateField";
import { TimeField } from "./TimeField";
import { RangeCalendar } from "./RangeCalender";
import { useOutsideClick } from "../hooks/useOutsideClick";
import { useKeyboardNav } from "../hooks/useKeyboardNav";

const normalizeEpoch = (ms: number) => {
  const d = new Date(ms);
  d.setSeconds(0, 0);
  return d.getTime();
};

export function DateTimeRangePicker({
  value,
  onChange,
  min,
  max,
  timeZone = DEFAULT_TIMEZONE,
  disabled = false,
}: DateTimeRangePickerProps) {
  const [localTimeZone, setLocalTimeZone] = useState(timeZone);

  const { defaultStart, defaultEnd } = useMemo(() => {
    const now = normalizeEpoch(Date.now());
    const start = value?.start ?? now;
    const end = value?.end ?? now + 60 * 60 * 1000;
    return {
      defaultStart: normalizeEpoch(start),
      defaultEnd: normalizeEpoch(end),
    };
  }, [value]);

  const [startDate, setStartDate] = useState(() =>
    epochToDateString(defaultStart, localTimeZone)
  );
  const [startTime, setStartTime] = useState(() =>
    epochToTimeString(defaultStart, localTimeZone)
  );
  const [endDate, setEndDate] = useState(() =>
    epochToDateString(defaultEnd, localTimeZone)
  );
  const [endTime, setEndTime] = useState(() =>
    epochToTimeString(defaultEnd, localTimeZone)
  );

  const [showCalendar, setShowCalendar] = useState(false);
  const [selectingStart, setSelectingStart] = useState(true);
 const calendarRef = useRef<HTMLDivElement | null>(null);

  useOutsideClick(calendarRef as React.RefObject<HTMLElement>, () =>
    setShowCalendar(false)
  );

  useKeyboardNav(showCalendar, () => setShowCalendar(false));

  useEffect(() => {
    if (!value) return;
    setStartDate(epochToDateString(value.start, localTimeZone));
    setStartTime(epochToTimeString(value.start, localTimeZone));
    setEndDate(epochToDateString(value.end, localTimeZone));
    setEndTime(epochToTimeString(value.end, localTimeZone));
  }, [value, localTimeZone]);

  const computeRange = (): InstantRange | null => {
    const startEpoch = zonedDateTimeToEpoch(startDate, startTime, localTimeZone);
    const endEpoch = zonedDateTimeToEpoch(endDate, endTime, localTimeZone);

    if (startEpoch === null || endEpoch === null) return null;

    let clampedStart = clampEpoch(startEpoch, min, max);
    let clampedEnd = clampEpoch(endEpoch, min, max);

    clampedStart = normalizeEpoch(clampedStart);
    clampedEnd = normalizeEpoch(clampedEnd);

    if (clampedEnd < clampedStart) {
      clampedEnd = clampedStart;
    }

    return { start: clampedStart, end: clampedEnd };
  };

  const handleApply = () => {
    const range = computeRange();
    if (range && onChange) {
      onChange(range);
    }
  };

  const handleDateSelect = (date: string, isStart: boolean) => {
    if (isStart) {
      setStartDate(date);
    } else {
      setEndDate(date);
    }
  };

  const handleOpenCalendar = (forStart: boolean) => {
    setSelectingStart(forStart);
    setShowCalendar(true);
  };

  const handleCancel = () => {
    setShowCalendar(false);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
          Date & Time Range
        </h2>
        <p className="text-lg text-slate-600 font-medium">
          Configure your timeline with precision
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-gradient-to-br from-emerald-500/30 via-teal-500/30 to-cyan-500/30 border-2 border-emerald-400/40 shadow-xl hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
          <span className="text-sm font-black text-emerald-300 uppercase tracking-wider">
            Timezone Configuration
          </span>
        </div>
        <TimeZoneSelect
          value={localTimeZone}
          onChange={setLocalTimeZone}
          disabled={disabled}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-2 border-blue-400/30 shadow-xl hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 rounded-full bg-blue-400"></div>
            <div className="text-sm font-black text-blue-300 uppercase tracking-widest">
              Start Time
            </div>
            <div className="h-1 flex-1 bg-gradient-to-r from-blue-400 to-transparent rounded-full"></div>
          </div>

          <div className="space-y-6">
            <DateField
              value={startDate}
              onChange={setStartDate}
              disabled={disabled}
              label="Date"
              theme="blue"
            />
            <TimeField
              value={startTime}
              onChange={setStartTime}
              disabled={disabled}
              label="Time"
              theme="blue"
            />
          </div>

          <button
            onClick={() => handleOpenCalendar(true)}
            disabled={disabled}
            className="w-full mt-8 px-8 py-5 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-black text-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            📅 Open Calendar
          </button>
        </div>

        <div className="p-8 rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-2 border-purple-400/30 shadow-xl hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 rounded-full bg-purple-400"></div>
            <div className="text-sm font-black text-purple-300 uppercase tracking-widest">
              End Time
            </div>
            <div className="h-1 flex-1 bg-gradient-to-r from-purple-400 to-transparent rounded-full"></div>
          </div>

          <div className="space-y-6">
            <DateField
              value={endDate}
              onChange={setEndDate}
              disabled={disabled}
              label="Date"
              theme="purple"
            />
            <TimeField
              value={endTime}
              onChange={setEndTime}
              disabled={disabled}
              label="Time"
              theme="purple"
            />
          </div>

          <button
            onClick={() => handleOpenCalendar(false)}
            disabled={disabled}
            className="w-full mt-8 px-8 py-5 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-black text-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            📅 Open Calendar
          </button>
        </div>
      </div>

{showCalendar && (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div
      ref={calendarRef}
      className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto overflow-x-hidden"
    >
      <div className="sticky top-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-6 md:p-8 rounded-t-3xl z-10">
        <h3 className="text-2xl md:text-3xl font-black mb-2">Calendar Selection</h3>
        <p className="text-base md:text-lg font-semibold opacity-90">
          {selectingStart ? "📍 Selecting Start Date" : "📍 Selecting End Date"}
        </p>
      </div>

      <div className="p-4 overflow-x-hidden ">
        <RangeCalendar
          startDate={startDate}
          endDate={endDate}
          onDateSelect={handleDateSelect}
          selectingStart={selectingStart}
         
        />
      </div>

      <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 md:p-8 flex gap-3 md:gap-4 z-10">
        <button
          onClick={handleApply}
          className="flex-1 px-6 md:px-8 py-3 md:py-4 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-base md:text-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all"
        >
           Apply
        </button>
        <button
          onClick={handleCancel}
          className="flex-1 px-4 md:px-8 py-3 md:py-4 rounded-2xl bg-gradient-to-r from-slate-500 to-slate-600 text-white font-bold text-base md:text-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all"
        >
           Cancel
        </button>
      </div>
    </div>
  </div>
)}
      <div className="flex gap-4 pt-4">
  <button
    onClick={handleApply}
    disabled={disabled}
    className="flex-1 px-8 py-5 rounded-2xl bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white font-black text-xl shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
  >
     Apply Range
  </button>
  <button
    onClick={handleCancel}
    disabled={disabled}
    className="flex-1 px-8 py-5 rounded-2xl bg-gradient-to-r from-slate-400 to-slate-500 text-white font-black text-xl shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
  >
     Cancel
  </button>
</div>
    </div>
  );
}