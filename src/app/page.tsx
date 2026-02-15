import styled from "styled-components";
import Footer from "../components/ui/Footer";
import Header from "../components/ui/Header";
import { Content, PageContainerFlex } from "../components/ui/PageContainer";

const Title = styled.h1`
  font-size: 24px;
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
