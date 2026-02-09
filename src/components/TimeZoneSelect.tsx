import { TIMEZONES } from "../constants/constants";

type TimeZoneSelectProps = {
  value: string;
  onChange: (tz: string) => void;
  disabled?: boolean;
};

export function TimeZoneSelect({
  value,
  onChange,
  disabled,
}: TimeZoneSelectProps) {
  return (
    <div className="w-full">
      <label className="block text-sm font-black text-indigo-700 uppercase tracking-wider mb-3">
        Time Zone
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        
        </div>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full pl-14 pr-12 py-5 text-lg font-bold text-indigo-900 bg-white border-2 border-indigo-200 rounded-2xl shadow-lg appearance-none cursor-pointer transition-all duration-200 hover:border-indigo-400 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:border-indigo-500 disabled:bg-slate-100 disabled:text-slate-400 disabled:border-slate-200 disabled:cursor-not-allowed disabled:hover:border-slate-200 disabled:hover:shadow-lg"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%235b21b6'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 1.25rem center",
            backgroundSize: "1.75rem",
          }}
        >
          {TIMEZONES.map((tz) => (
            <option key={tz.value} value={tz.value} className="py-3 font-bold">
              {tz.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}