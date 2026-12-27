import { useEffect } from "react";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Process } from "./components/Process";
import { Services } from "./components/Services";
import { Stack } from "./components/Stack";
import { Work } from "./components/Work";
import { LanguageProvider } from "./i18n/LanguageProvider";

function scrollToHash() {
  const id = window.location.hash.replace("#", "");
  if (!id) return;
  document.getElementById(id)?.scrollIntoView();
}

export default function App() {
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
    <LanguageProvider>
      <div className="site-grid relative min-h-svh bg-[var(--color-ink)]">
        <div className="site-noise" aria-hidden="true" />
        <Header />
        <main id="main">
          <Hero />
          <Services />
          <Work />
          <Stack />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
