import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import "./index.css";

import { SuratProvider } from "./context/SuratContext.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>

    <SuratProvider>

      <App />

    </SuratProvider>

  </StrictMode>
);