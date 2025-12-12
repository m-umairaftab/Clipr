import { Box } from "@/components/elements/Box";
import Body from "@/layout/Body/Body";
import Header from "@/layout/Header/Header";
import { Fragment } from "react/jsx-runtime";

function HomeView() {
  return (
    <Fragment>
      <Header />
      <Body />
    </Fragment>
  );
}

export default HomeView;
