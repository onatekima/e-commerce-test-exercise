import styled from "styled-components";
import Footer from "../components/ui/Footer";
import Header from "../components/ui/Header";
import { PageContainerFlex } from "../components/ui/PageContainer";

const Content = styled.main`
  flex-grow: 1;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Title = styled.h1`
  font-size: 1.8rem;
`;

const Text = styled.p`
  color: var(--color-gray);
`;

export default function Home() {
  return (
    <PageContainerFlex>
      <Header />
      <Content>
        <Title>Kim E-Commerce</Title>
        <Text>Browse products with filter, sort, and search.</Text>
      </Content>
      <Footer />
    </PageContainerFlex>
  );
}
