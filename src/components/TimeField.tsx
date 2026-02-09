import { MINUTE_STEP } from "../constants/constants";

type TimeFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  theme?: "blue" | "purple";
};

export function TimeField({ label, value, onChange, disabled, theme = "blue" }: TimeFieldProps) {
  const generateTimeOptions = () => {
    const options: string[] = [];
    for (let h = 0; h < 24; h++) {
      for (let m = 0; m < 60; m += MINUTE_STEP) {
        const hour = String(h).padStart(2, "0");
        const minute = String(m).padStart(2, "0");
        options.push(`${hour}:${minute}`);
      }
    }
    return options;
  };

  const themeColors = {
    blue: {
      label: "text-blue-300",
      icon: "text-blue-400",
      border: "border-blue-400/30",
      hoverBorder: "hover:border-blue-400/50",
      focusRing: "focus:ring-blue-400/50",
      focusBorder: "focus:border-blue-400",
      bg: "bg-white/10",
    },
    purple: {
      label: "text-purple-300",
      icon: "text-purple-400",
      border: "border-purple-400/30",
      hoverBorder: "hover:border-purple-400/50",
      focusRing: "focus:ring-purple-400/50",
      focusBorder: "focus:border-purple-400",
      bg: "bg-white/10",
    },
  };

  const colors = themeColors[theme];

  return (
    <div className="flex-1">
      <label className={`block text-sm font-black ${colors.label} uppercase tracking-wider mb-3`}>
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <svg
            className={`w-7 h-7 ${colors.icon}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={`w-full pl-14 pr-12 py-6 text-2xl font-bold text-black ${colors.bg} backdrop-blur-sm border-2 ${colors.border} rounded-2xl shadow-lg appearance-none cursor-pointer transition-all duration-200 ${colors.hoverBorder} hover:shadow-xl focus:outline-none focus:ring-4 ${colors.focusRing} ${colors.focusBorder} disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed disabled:hover:border-slate-200 disabled:hover:shadow-md`}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23ffffff'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 1.5rem center",
            backgroundSize: "2rem",
          }}
        >
          {generateTimeOptions().map((time) => (
            <option key={time} value={time} className="py-2 font-bold">
              {time}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}