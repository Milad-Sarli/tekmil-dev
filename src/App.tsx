import { useEffect } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { parseRoute } from "./paths";

function scrollToHash() {
  const id = window.location.hash.replace("#", "");
  if (!id) return;
  document.getElementById(id)?.scrollIntoView();
}

export default function App({ url }: { url?: string }) {
  const pathname = url ?? (typeof window === "undefined" ? "/" : window.location.pathname);
  const route = parseRoute(pathname);
  const onHome = route.kind === "home";

  useEffect(() => {
    const frame = window.requestAnimationFrame(scrollToHash);
    const timeout = window.setTimeout(scrollToHash, 320);
    void document.fonts?.ready.then(scrollToHash);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  return (
    <LanguageProvider lang={route.lang}>
      <div className="site-grid relative min-h-svh bg-[var(--color-ink)]">
        <div className="site-noise" aria-hidden="true" />
        <Header pathname={route.kind === "notFound" ? pathname : route.path} onHome={onHome} />
        <main id="main">
          {route.kind === "home" ? <HomePage /> : null}
          {route.kind === "case" ? <CaseStudyPage project={route.project} /> : null}
          {route.kind === "notFound" ? <NotFoundPage /> : null}
        </main>
        <Footer onHome={onHome} />
      </div>
    </LanguageProvider>
  );
}
