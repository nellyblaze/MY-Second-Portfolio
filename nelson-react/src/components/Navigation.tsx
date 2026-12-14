import { useEffect, useRef, useState } from "react";
import { asset } from "../data/profile";
const links = [
  ["home", "Home"],
  ["work", "Work"],
  ["about", "About"],
  ["stack", "Stack"],
  ["contact", "Contact"],
];
export function Navigation() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("home"),
    [progress, setProgress] = useState(0),
    [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null),
    toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function update() {
      setScrolled(scrollY > 30);
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? (scrollY / max) * 100 : 0);
      let current = "home";
      for (const [id] of links) {
        if (
          (document.getElementById(id)?.getBoundingClientRect().top ??
            Infinity) <=
          innerHeight * 0.35
        )
          current = id;
      }
      if (max > 0 && scrollY >= max - 5) current = "contact";
      setActive(current);
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  return (
    <>
      <div id="progress" aria-hidden="true" style={{ width: `${progress}%` }} />
      <header ref={header} className={scrolled ? "scrolled" : ""}>
        <nav className="wrap" aria-label="Main navigation">
          <a
            className="logo"
            href="#home"
            aria-label="Nelson — home"
            onClick={() => setOpen(false)}
          >
            <span className="brandmark">
              <img src={asset("logo-mark.png")} alt="" />
            </span>
            <span>
              <span className="brandname">
                nelson<span className="accent">.</span>
              </span>
              <span className="brandcaption">FRONTEND / DEV</span>
            </span>
          </a>
          <div id="nav-menu" className={`navlinks ${open ? "open" : ""}`}>
            {links.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? "active" : ""}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
          <a className="navcta" href="#contact" onClick={() => setOpen(false)}>
            Let's talk <span aria-hidden="true">↗</span>
          </a>
          <button
            ref={toggle}
            className="menu-toggle"
            type="button"
            aria-controls="nav-menu"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((v) => !v)}
          >
            <i />
            <i />
          </button>
        </nav>
      </header>
    </>
  );
}
