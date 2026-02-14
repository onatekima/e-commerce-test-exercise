"use client";

import styled from "styled-components";

export function BrandMark() {
  return <Logo aria-hidden="true" />;
}

export const BrandText = styled.span`
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-size: 0.9rem;
`;

const Logo = styled.span`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(145deg, var(--color-blue), var(--color-gray));
  display: inline-block;
`;
