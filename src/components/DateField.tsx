type DateFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  theme?: "blue" | "purple";
};

export function DateField({ label, value, onChange, disabled, theme = "blue" }: DateFieldProps) {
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
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={`w-full pl-14 pr-4 py-6 text-2xl font-bold text-black ${colors.bg} backdrop-blur-sm border-2 ${colors.border} rounded-2xl shadow-lg cursor-pointer transition-all duration-200 ${colors.hoverBorder} hover:shadow-xl focus:outline-none focus:ring-4 ${colors.focusRing} ${colors.focusBorder} disabled:bg-slate-100 disabled:text-slate-400 disabled:border-slate-200 disabled:cursor-not-allowed disabled:hover:border-slate-200 disabled:hover:shadow-md [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-70 [&::-webkit-calendar-picker-indicator]:hover:opacity-100 [&::-webkit-calendar-picker-indicator]:transition-opacity [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert`}
        />
      </div>
    </div>
  );
}