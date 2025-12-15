import { Button } from "./Button";
import { ToggleButtonProps } from "./types";
import type { ComponentProps } from "@stitches/react";

type ButtonVariants = ComponentProps<typeof Button>;

export default function ToggleButton({
  options,
  value,
  onChange,
  size = "md",
  variant = "theme",
}: ToggleButtonProps & {
  size?: ButtonVariants["size"];
  variant?: ButtonVariants["variant"];
}) {
  return (
    <Button
      size={size}
      variant={variant}
      onClick={() => {
        const currentIndex = options.findIndex((o) => o.value === value);
        const nextIndex = (currentIndex + 1) % options.length;
        onChange(options[nextIndex].value);
      }}
    >
      {options.find((o) => o.value === value)?.icon ||
        options.find((o) => o.value === value)?.label}
    </Button>
  );
}
