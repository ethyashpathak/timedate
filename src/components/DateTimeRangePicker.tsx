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
    if (!range) return;

    onChange?.(range);
    setShowCalendar(false);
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

      <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 border-2 border-indigo-100 shadow-lg">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
          <span className="text-sm font-bold text-indigo-900 uppercase tracking-wider">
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
        <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 shadow-xl hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="px-4 py-2 rounded-xl bg-blue-500 text-white font-black text-sm shadow-md">
              START
            </div>
            <div className="h-1 flex-1 bg-gradient-to-r from-blue-500 to-transparent rounded-full"></div>
          </div>

          <div className="space-y-5">
            <DateField
              value={startDate}
              onChange={setStartDate}
              disabled={disabled}
              label="Date"
            />

            <TimeField
              value={startTime}
              onChange={setStartTime}
              disabled={disabled}
              label="Time"
            />
          </div>

          <button
            onClick={() => handleOpenCalendar(true)}
            disabled={disabled}
            className="w-full mt-6 px-6 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            📅 Open Calendar
          </button>
        </div>

        <div className="p-8 rounded-3xl bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 shadow-xl hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="px-4 py-2 rounded-xl bg-purple-500 text-white font-black text-sm shadow-md">
              END
            </div>
            <div className="h-1 flex-1 bg-gradient-to-r from-purple-500 to-transparent rounded-full"></div>
          </div>

          <div className="space-y-5">
            <DateField
              value={endDate}
              onChange={setEndDate}
              disabled={disabled}
              label="Date"
            />

            <TimeField
              value={endTime}
              onChange={setEndTime}
              disabled={disabled}
              label="Time"
            />
          </div>

          <button
            onClick={() => handleOpenCalendar(false)}
            disabled={disabled}
            className="w-full mt-6 px-6 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            📅 Open Calendar
          </button>
        </div>
      </div>

      {showCalendar && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div
            ref={calendarRef}
            className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-auto"
          >
            <div className="sticky top-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-8 rounded-t-3xl">
              <h3 className="text-3xl font-black mb-2">Calendar Selection</h3>
              <p className="text-lg font-semibold opacity-90">
                {selectingStart
                  ? "📍 Selecting Start Date"
                  : "📍 Selecting End Date"}
              </p>
            </div>

            <div className="p-8">
              <RangeCalendar
                startDate={startDate}
                endDate={endDate}
                onDateSelect={handleDateSelect}
                selectingStart={selectingStart}
              />
            </div>

            <div className="sticky bottom-0 bg-white border-t border-slate-200 p-8 flex gap-4">
              <button
                onClick={handleApply}
                className="flex-1 px-8 py-4 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all"
              >
                ✓ Apply
              </button>

              <button
                onClick={handleCancel}
                className="flex-1 px-8 py-4 rounded-2xl bg-gradient-to-r from-slate-500 to-slate-600 text-white font-bold text-lg shadow-lg  hover:scale-105 active:scale-95 transition-all"
              >
                ✕ Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
