import { styled } from "@/theme";

const LoaderWrapper = styled("div", {
  height: "$height$fullPage",
  width: "$width$fullPage",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "$background",
});

const Spinner = styled("div", {
  width: "$px40",
  height: "$px40",
  borderRadius: "$radius$rounded",
  border: "$px3 solid $border",
  borderTopColor: "$text",
  animation: "spin 0.8s linear infinite",

  "@keyframes spin": {
    to: { transform: "rotate(360deg)" },
  },
});

export function Loader() {
  return (
    <LoaderWrapper>
      <Spinner />
    </LoaderWrapper>
  );
}
