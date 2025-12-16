import { styled } from "@/theme";
import { rotate360 } from "@/theme";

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
  animation: `${rotate360} 0.8s linear infinite`,
});

export function Loader() {
  return (
    <LoaderWrapper>
      <Spinner />
    </LoaderWrapper>
  );
}
