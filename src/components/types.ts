export type InstantRange = {
  start: number; 
  end: number;   
};

export type TimeZoneOption = {
  label: string;
  value: string; 
};

export type DateTimeRangePickerProps = {
  value?: InstantRange;
  onChange?: (range: InstantRange) => void;

  min?: number; 
  max?: number; 

  timeZone?: string; 
  disabled?: boolean;
};