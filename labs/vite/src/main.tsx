import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import "./style.css";

// Busca el elemento "root" definido en index.html.
// El signo ! indica a TypeScript que ese elemento sí existe.
ReactDOM.createRoot(document.getElementById("root")!).render(
  // StrictMode ayuda a detectar problemas durante el desarrollo.
  <React.StrictMode>
    <App />
  </React.StrictMode>
);