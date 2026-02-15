import Link from "next/link";
import { notFound } from "next/navigation";
import styled from "styled-components";
import { Button } from "antd";
import Header from "../../../components/ui/Header";
import Footer from "../../../components/ui/Footer";
import { Content, PageContainerFlex } from "../../../components/ui/PageContainer";
import ProductsGrid from "../../../components/products/ProductsGrid";
import { getProduct } from "../../../lib/products";

const Breadcrumb = styled.div`
  font-size: 14px;
  color: var(--color-gray);
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ProductContainer = styled.div`
  display: flex;
  gap: 8px;
`;

const Actions = styled.div`
  margin-top: 24px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

type PageProps = {
  params: {
    id: string;
  };
};

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;

  let product;
  try {
    product = await getProduct(id);
  } catch (error) {
    notFound();
  }

  return (
    <PageContainerFlex>
      <Header />
      <Content>
        <Breadcrumb>
          <Link href="/products">Products</Link>
          <span>/</span>
          <span>{product.title}</span>
        </Breadcrumb>
        <ProductContainer>
          <ProductsGrid products={[product]} />
          <Actions>
            <Button type="default">Add to Cart</Button>
            <Button type="primary">Buy Now</Button>
          </Actions>
        </ProductContainer>
      </Content>
      <Footer />
    </PageContainerFlex>
  );
}
