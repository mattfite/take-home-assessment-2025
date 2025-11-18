// src/app/layout.tsx

import "../../index.css";
import React from "react";
import { Provider } from "@/components/ui/provider"
import { pageLayout } from "../../styled-system/recipes";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en" data-theme="light">
      <body>
        <Provider>
          <div className={pageLayout()}>
            {children}
          </div>
        </Provider>
      </body>
    </html>
  );
}
