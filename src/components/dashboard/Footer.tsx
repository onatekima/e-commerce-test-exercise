"use client";

import styled from "styled-components";
import { BrandMark, BrandText } from "./Brand";

export default function Footer() {
  return (
    <Wrapper>
      <Brand>
        <BrandMark />
        <BrandText>Kim E-Commerce</BrandText>
      </Brand>
      <Note>(c) 2026 Kim E-Commerce. All rights reserved.</Note>
    </Wrapper>
  );
}

const Wrapper = styled.footer`
  border-top: 1px solid var(--color-gray);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Note = styled.div`
  color: var(--color-gray);
  font-size: 0.85rem;
`;
