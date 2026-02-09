import { MINUTE_STEP } from "../constants/constants";

type TimeFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export function TimeField({ label, value, onChange, disabled }: TimeFieldProps) {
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

  return (
    <div className="flex-1">
      <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-3">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          
        </div>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full pl-12 pr-10 py-4 text-lg font-bold text-slate-800 bg-white border-2 border-slate-200 rounded-2xl shadow-md appearance-none cursor-pointer transition-all duration-200 hover:border-indigo-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-200 focus:border-indigo-400 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed disabled:hover:border-slate-200 disabled:hover:shadow-md"
          style={{
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 1rem center",
            backgroundSize: "1.5rem",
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