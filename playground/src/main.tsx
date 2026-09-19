import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "starzn-ui/styles.css";
import "./app.css";
import { App } from "./App.js";

const root = document.getElementById("root");
if (!root) throw new Error("Missing application root");
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
