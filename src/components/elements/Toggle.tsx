import { Button } from "./Button";
import { TToggleButtonProps } from "./types";
import type { ComponentProps } from "@stitches/react";

type TButtonVariants = ComponentProps<typeof Button>;

export function ToggleButton({
  options,
  value,
  onChange,
  size = "md",
  variant = "theme",
}: TToggleButtonProps & {
  size?: TButtonVariants["size"];
  variant?: TButtonVariants["variant"];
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
