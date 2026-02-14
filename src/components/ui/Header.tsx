"use client";

import Link from "next/link";
import styled from "styled-components";
import { BrandMark, BrandText } from "./Brand";

const Wrapper = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 24px ;
  border-bottom: 1px solid var(--color-gray);
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const NavLink = styled(Link)`
  font-size: 0.9rem;
  color: var(--color-gray);
  transition: color 0.2s ease;

  &:hover {
    color: var(--color-black);
  }
`;

export default function Header() {
  return (
    <Wrapper>
      <Brand href="/">
        <BrandMark />
        <BrandText>Kim E-Commerce</BrandText>
      </Brand>
      <Nav>
        <NavLink href="/products">Products</NavLink>
      </Nav>
    </Wrapper>
  );
}


