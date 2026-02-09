type DateFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export function DateField({ label, value, onChange, disabled }: DateFieldProps) {
  return (
    <div className="flex-1">
      <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-3">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
         
        </div>
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full pl-12 pr-4 py-4 text-lg font-bold text-slate-800 bg-white border-2 border-slate-200 rounded-2xl shadow-md cursor-pointer transition-all duration-200 hover:border-indigo-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-200 focus:border-indigo-400 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed disabled:hover:border-slate-200 disabled:hover:shadow-md [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-70 [&::-webkit-calendar-picker-indicator]:hover:opacity-100 [&::-webkit-calendar-picker-indicator]:transition-opacity"
        />
      </div>
    </div>
  );
}