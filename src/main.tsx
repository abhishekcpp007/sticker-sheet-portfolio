import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

const ROOT_ID = "root";

const container = document.getElementById(ROOT_ID);
if (!container) {
  throw new Error(`#${ROOT_ID} is missing from index.html`);
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
