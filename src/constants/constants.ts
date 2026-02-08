
export const DEFAULT_TIMEZONE = "Asia/Kolkata";

export const TIMEZONES = [
  { label: "India (Kolkata)", value: "Asia/Kolkata" },
  { label: "UTC", value: "UTC" },

  { label: "USA (New York)", value: "America/New_York" },
  { label: "USA (Chicago)", value: "America/Chicago" },
  { label: "USA (Denver)", value: "America/Denver" },
  { label: "USA (Los Angeles)", value: "America/Los_Angeles" },

  { label: "Canada (Toronto)", value: "America/Toronto" },
  { label: "Canada (Vancouver)", value: "America/Vancouver" },

  { label: "UK (London)", value: "Europe/London" },
  { label: "Germany (Berlin)", value: "Europe/Berlin" },
  { label: "France (Paris)", value: "Europe/Paris" },

  { label: "UAE (Dubai)", value: "Asia/Dubai" },

  { label: "Japan (Tokyo)", value: "Asia/Tokyo" },
  { label: "China (Shanghai)", value: "Asia/Shanghai" },
  { label: "Singapore", value: "Asia/Singapore" },

  { label: "Australia (Sydney)", value: "Australia/Sydney" },
] as const;

export const MINUTE_STEP = 5;
