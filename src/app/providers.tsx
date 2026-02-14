"use client";

import React from "react";
import { ConfigProvider } from "antd";
import StyledComponentsRegistry from "../lib/StyledComponentsRegistry";

const palette = {
  black: "#030303",
  white: "#ffffff",
  blue: "#003366",
  gray: "#a3a3a3",
};

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <StyledComponentsRegistry>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: palette.blue,
            colorTextBase: palette.black,
            colorTextSecondary: palette.gray,
            colorBgBase: palette.white,
            colorBorder: palette.gray,
            borderRadius: 8,
          },
          components: {
            Input: {
              paddingInline: 16,
            },
            Card: {
              borderRadiusLG: 14,
            },
          },
        }}
      >
        {children}
      </ConfigProvider>
    </StyledComponentsRegistry>
  );
}
