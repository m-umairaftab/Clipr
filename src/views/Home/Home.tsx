import { Container } from "@/components/elements/Container";
import Header from "@/layout/Header/Header";
import { useTranslation } from "react-i18next";

function HomeView() {
  const { t, i18n } = useTranslation();
  return (
    <Container>
      <Header />
    </Container>
  );
}
export default HomeView;
