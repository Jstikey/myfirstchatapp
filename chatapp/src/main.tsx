// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import GlobalConext from "./context/context.tsx";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <GlobalConext>
    <App />
  </GlobalConext>,
  // </StrictMode>,
);
