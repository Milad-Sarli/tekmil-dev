import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./fonts.css";
import "./index.css";
import App from "./App.tsx";
import { redirectLegacyLang } from "./i18n/lang";

if (!redirectLegacyLang()) {
  const root = document.getElementById("root")!;
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  );

  if (root.childElementCount > 0) {
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
}
