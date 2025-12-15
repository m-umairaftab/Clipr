export interface ToggleOption {
  value: string;
  label?: string;
  icon?: React.ReactNode;
}

export interface ToggleButtonProps {
  options: ToggleOption[];
  value: string;
  onChange: (value: string) => void;
}