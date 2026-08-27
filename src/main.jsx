import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { SuratProvider } from "./context/SuratContext";
import "./styles/global.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <SuratProvider>
        <App />
      </SuratProvider>
    </AuthProvider>
  </StrictMode>
);