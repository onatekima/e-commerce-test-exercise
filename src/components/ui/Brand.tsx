"use client";

import styled from "styled-components";

export const BrandText = styled.span`
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  font-size: 14px;
`;

const Logo = styled.span`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(145deg, var(--color-blue), var(--color-gray));
  display: inline-block;
`;

export function BrandMark() {
  return <Logo aria-hidden="true" />;
}
