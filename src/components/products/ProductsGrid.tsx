"use client";

import Link from "next/link";
import styled from "styled-components";
import { Card, Rate, Tag } from "antd";
import type { Product } from "../../lib/products";
import { toTitleCase } from "../../lib/format";

type Props = {
  products: Product[];
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 300px));
  gap: 16px;
  justify-content: center;
`;

const CardItem = styled(Card)`
  border: 1px solid var(--color-gray);
  cursor: pointer;
  width: 100%;
  transition: transform 0.2s ease, box-shadow 0.2s ease,
    border-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: var(--color-blue);
    box-shadow: 0 6px 12px var(--color-gray);
  }
`;

const CardLink = styled(Link)`
  display: block;
`;

const Image = styled.img`
  height: 170px;
  width: 100%;
  object-fit: cover;
  border-radius: 12px;
  background: var(--surface);
  margin-bottom: 12px;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ProductTag = styled(Tag)`
  align-self: flex-start;
`;

const Title = styled.h3`
  font-size: 16px;
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const Price = styled.div`
  font-size: 14px;
  font-weight: 600;
`;

const Rating = styled.div`
  color: var(--color-gray);
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const MetaText = styled.div`
  color: var(--color-gray);
  font-size: 14px;
`;

const Empty = styled.div`
  padding: 12px 0;
  color: var(--color-gray);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 14px;
`;

export default function ProductsGrid({ products }: Props) {
  if (products.length === 0) {
    return <Empty>No products found</Empty>;
  }

  return (
    <Grid>
      {products.map((product) => (
        <CardLink href={`/products/${product.id}`} key={product.id}>
          <CardItem>
            <Image src={product.thumbnail} alt={product.title} />
            <Info>
              <ProductTag color="blue">{toTitleCase(product.category)}</ProductTag>
              <Title>{product.title}</Title>
              <MetaRow>
                <Price>${product.price}</Price>
                <Rating>
                  <Rate
                    allowHalf
                    disabled
                    value={product.rating}
                    style={{ fontSize: "13.6px" }}
                  />
                  <span>{product.rating.toFixed(1)}</span>
                </Rating>
              </MetaRow>
              <MetaRow>
                <MetaText>
                  {product.brand ? `${product.brand} - ` : ""}
                  {product.stock} in stock
                </MetaText>
              </MetaRow>
            </Info>
          </CardItem>
        </CardLink>
      ))}
    </Grid>
  );
}
