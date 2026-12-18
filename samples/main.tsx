import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../src/styles.css";
import "./samples.css";
import { App } from "./app";

const root = document.getElementById("root");
if (!root) {
  throw new Error("Falta el nodo #root.");
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
