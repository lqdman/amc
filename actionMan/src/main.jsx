import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./pages/App";

// Устанавливаем глобальные переменные
globalThis.process = globalThis.process || { env: {} };
globalThis.process.env.NODE_ENV = import.meta.env.MODE;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
