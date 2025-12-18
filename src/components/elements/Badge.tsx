import { styled } from "@/theme";

export const Badge = styled("span", {
  padding: "$rem$0_25 $rem$0_5",
  borderRadius: "$px$4",
  fontSize: "$rem$0_68",
  fontWeight: "bold",
  border: "$px$1 solid",

  variants: {
    status: {
      completed: {
        backgroundColor: "rgba(34, 197, 94, 0.2)",
        color: "$green",
        borderColor: "rgba(34, 197, 94, 0.3)",
      },
    },
  },
});
