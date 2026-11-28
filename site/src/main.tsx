import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@nfmmu/udon-react/tokens.css";
import "@nfmmu/udon-react/styles.css";
import "./styles.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
