import styled from "styled-components";
import Footer from "../../components/ui/Footer";
import Header from "../../components/ui/Header";
import { PageContainerFlex, Content } from "../../components/ui/PageContainer";
import { getCategories, getProducts, type Product } from "../../lib/products";
import ProductsView from "@/components/products/ProductsView";

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const PageTitle = styled.h1`
  font-size: 24px;
`;

type SearchParams = {
  search?: string;
  category?: string;
  sort?: string;
};

type PageProps = {
  searchParams?: Promise<SearchParams>;
};

function sortProducts(products: Product[], sort: string) {
  const items = [...products];
  switch (sort) {
    case "price-asc":
      items.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      items.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      items.sort((a, b) => b.rating - a.rating);
      break;
    case "title-asc":
      items.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      break;
  }
  return items;
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const resolvedParams = (await searchParams) ?? {};
  const search = resolvedParams.search?.trim() ?? "";
  const category = resolvedParams.category?.trim() ?? "";
  const sort = resolvedParams.sort?.trim() ?? "";

  const [products, categories] = await Promise.all([
    getProducts({ search, category }),
    getCategories(),
  ]);
  const filtered =
    search && category
      ? products.filter((product) => product.category === category)
      : products;
  const sorted = sortProducts(filtered, sort);

  return (
    <PageContainerFlex>
      <Header />
      <Content>
        <Intro>
          <PageTitle>Products</PageTitle>
        </Intro>
        <ProductsView
          products={sorted}
          categories={categories}
          initialSearch={search}
          initialCategory={category}
          initialSort={sort}
        />
      </Content>
      <Footer />
    </PageContainerFlex>
  );
}
