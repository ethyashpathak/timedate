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

  const calendarRef = useRef<HTMLDivElement>(null);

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
  <div className="w-full h-full p-10">
    <div className="w-full h-full space-y-10">

      <div>
        <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
          Date & Time Range Picker
        </h2>
        <p className="text-slate-500 mt-2 text-base">
          Choose a timezone and select a start/end range.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-600 uppercase tracking-widest">
          Timezone
        </h3>

        <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
          <TimeZoneSelect
            value={localTimeZone}
            onChange={setLocalTimeZone}
            disabled={disabled}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="p-7 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white shadow-md hover:shadow-lg transition">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-900">
              Start Date & Time
            </h3>
            <span className="text-xs font-bold px-4 py-1.5 rounded-full bg-blue-100 text-blue-700">
              START
            </span>
          </div>

          <div className="space-y-6">
            <DateField
              label="Start Date"
              value={startDate}
              onChange={setStartDate}
              disabled={disabled}
            />

            <TimeField
              label="Start Time"
              value={startTime}
              onChange={setStartTime}
              disabled={disabled}
            />

            <button
              onClick={() => handleOpenCalendar(true)}
              disabled={disabled}
              className="w-full px-5 py-3 rounded-2xl bg-blue-50 text-blue-700 font-bold hover:bg-blue-100 transition disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              Select Start Date from Calendar →
            </button>
          </div>
        </div>

        <div className="p-7 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white shadow-md hover:shadow-lg transition">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-900">
              End Date & Time
            </h3>
            <span className="text-xs font-bold px-4 py-1.5 rounded-full bg-purple-100 text-purple-700">
              END
            </span>
          </div>

          <div className="space-y-6">
            <DateField
              label="End Date"
              value={endDate}
              onChange={setEndDate}
              disabled={disabled}
            />

            <TimeField
              label="End Time"
              value={endTime}
              onChange={setEndTime}
              disabled={disabled}
            />

            <button
              onClick={() => handleOpenCalendar(false)}
              disabled={disabled}
              className="w-full px-5 py-3 rounded-2xl bg-purple-50 text-purple-700 font-bold hover:bg-purple-100 transition disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              Select End Date from Calendar →
            </button>
          </div>
        </div>
      </div>

      {showCalendar && (
        <div
          ref={calendarRef}
          className="p-8 rounded-2xl border border-slate-200 bg-white shadow-lg animate-fadeIn"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">
              Calendar Selection
            </h3>

            <span className="text-xs font-bold px-4 py-2 rounded-full bg-slate-100 text-slate-700">
              {selectingStart ? "Selecting Start Date" : "Selecting End Date"}
            </span>
          </div>

          <RangeCalendar
            startDate={startDate}
            endDate={endDate}
            onDateSelect={handleDateSelect}
            selectingStart={selectingStart}
          />
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-5 pt-6 border-t border-slate-200">
        <button
          onClick={handleApply}
          disabled={disabled}
          className="flex-1 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xl font-extrabold shadow-lg hover:from-blue-700 hover:to-blue-800 active:scale-[0.98] transition disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed"
        >
          Apply
        </button>

        <button
          onClick={handleCancel}
          disabled={disabled}
          className="flex-1 px-8 py-4 rounded-2xl bg-slate-100 text-slate-700 text-xl font-extrabold border border-slate-200 hover:bg-slate-200 active:scale-[0.98] transition disabled:bg-gray-100 disabled:cursor-not-allowed"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
);


}
