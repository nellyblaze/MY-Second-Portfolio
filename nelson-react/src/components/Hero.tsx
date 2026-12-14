import { Particles } from "./Interactive";
export function Hero({
  paused,
  toggle,
}: {
  paused: boolean;
  toggle: () => void;
}) {
  return (
    <section className="hero" id="home">
      <Particles paused={paused} />
      <div aria-hidden="true" className="orbit">
        <i></i>
        <i></i>
        <i></i>
        <b></b>
      </div>
      <div className="wrap">
        <div className="mono">
          <span className="dot"></span> Chukwuemeka Nelson / Frontend developer
        </div>
        <h1>
          <span className="line">
            <span>Interfaces</span>
          </span>
          <span className="line">
            <span className="outline">with purpose.</span>
          </span>
          <span className="line">
            <span>
              Built to last<span className="accent">.</span>
            </span>
          </span>
        </h1>
        <div className="intro">
          <p>
            I’m Chukwuemeka Nelson, a frontend developer focused on translating
            complex ideas into accessible, responsive and thoughtfully
            engineered web applications. I combine modern frontend development
            with AI-assisted design and rapid prototyping to bring ideas to life
            efficiently.
          </p>
          <div className="actions">
            <a className="btn" href="#work">
              Explore my work ↘
            </a>
            <a
              className="btn secondary"
              href="https://github.com/Nellyblaze"
              rel="noopener"
              target="_blank"
            >
              GitHub ↗
            </a>
          </div>
          <a className="mono scrollcue" href="#work">
            Scroll to explore <span>↓</span>
          </a>
          <button
            aria-pressed={paused}
            className="motion"
            id="motion"
            type="button"
            onClick={toggle}
          >
            {paused ? "Resume motion" : "Pause motion"}
          </button>
        </div>
      </div>
    </section>
  );
}
