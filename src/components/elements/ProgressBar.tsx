import { styled } from "@/theme";
import { Box } from "./Box";
import { TProgressBarProps } from "./types/progressbar";

const ProgressBarBg = styled(Box, {
  width: "100%",
  height: "6px",
  backgroundColor: "#151e2eff",
  borderRadius: "3px",
  overflow: "hidden",
});

const ProgressBarFill = styled(Box, {
  height: "$percent$100",
  transition: "width 0.3s ease",

  variants: {
    status: {
      completed: {
        backgroundColor: "#22c55e",
      },
    },
  },
});

export function ProgressBar({
  progress = 100,
  status = "completed",
}: TProgressBarProps) {
  return (
    <ProgressBarBg>
      <ProgressBarFill status={status} style={{ width: `${progress}%` }} />
    </ProgressBarBg>
  );
}
