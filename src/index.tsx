import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { LayoutApp } from "src/layout/app";
import "src/services/util";
import "src/style/index.scss";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <LayoutApp />
    </BrowserRouter>
  </StrictMode>,
);
