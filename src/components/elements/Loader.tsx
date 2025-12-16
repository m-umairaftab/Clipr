import { styled } from "@/theme";

const LoaderWrapper = styled("div", {
  height: "$percent$100",
  width: "$vw$fullPage",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "$background",
});

const Spinner = styled("div", {
  width: "$px$40",
  height: "$px$40",
  borderRadius: "$radius$rounded",
  border: "$px$3 solid $border",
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
