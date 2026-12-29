import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.tsx";
import { documentHead, htmlAttrs } from "./seo";
import { prerenderTargets } from "./paths";
import { buildSitemap } from "./seo";

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <App url={url} />
    </StrictMode>,
  );
  return {
    html,
    head: documentHead(url),
    attrs: htmlAttrs(url),
  };
}

export { buildSitemap, prerenderTargets };
