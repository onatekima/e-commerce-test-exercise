"use client";

import styled from "styled-components";

export const PageContainer = styled.div`
  background: var(--color-white);
  color: var(--color-black);
  min-height: 100vh;
`;

export const PageContainerFlex = styled(PageContainer)`
  display: flex;
  flex-direction: column;
`;

export const Content = styled.main`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 24px;
  gap: 16px;
`;