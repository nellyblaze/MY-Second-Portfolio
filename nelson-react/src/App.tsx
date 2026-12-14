import { useEffect, useState } from "react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Work } from "./components/Work";
import { About } from "./components/About";
import { Stack } from "./components/Stack";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Marquee } from "./components/Interactive";
export default function App() {
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>(".content .wrap"),
    );
    if (paused || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    nodes.forEach((n) => {
      n.classList.add("reveal");
      obs.observe(n);
    });
    return () => {
      obs.disconnect();
      nodes.forEach((n) => n.classList.remove("reveal", "visible"));
    };
  }, [paused]);
  return (
    <div
      className={`min-h-screen antialiased ${paused ? "paused" : ""}`}
      onPointerMove={(e) => {
        const tile = (e.target as Element).closest<HTMLElement>(".tile");
        if (tile) {
          const r = tile.getBoundingClientRect();
          tile.style.setProperty("--x", `${e.clientX - r.left}px`);
          tile.style.setProperty("--y", `${e.clientY - r.top}px`);
        }
      }}
    >
      <a className="sr-only focus:not-sr-only" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero paused={paused} toggle={() => setPaused((v) => !v)} />
        <Marquee />
        <Work />
        <About />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
