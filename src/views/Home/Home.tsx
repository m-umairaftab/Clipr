import { Container } from '@/components/elements';
import { HomeContent } from '../HomeContent';
import { Header } from '@/layout/Header';

export function HomeView() {
  return (
    <Container>
      <Header />
      <HomeContent />
    </Container>
  );
}
