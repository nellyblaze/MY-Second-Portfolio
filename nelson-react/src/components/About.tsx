import { Terminal } from "./Interactive";
export function About() {
  return (
    <section className="content" id="about">
      <div className="wrap">
        <div className="mono">
          <span className="accent">02</span> / The developer
        </div>
        <h2>
          Design-minded.
          <br />
          Engineering-led<span className="accent">.</span>
        </h2>
        <p>
          I bridge the gap between solid web fundamentals and modern frontend
          engineering. Moving beyond basic HTML and CSS, I build robust
          applications using TypeScript, React, Next.js, and Vue—focusing on
          reusable architecture and the fine details that make an interface feel
          effortless. I actively leverage AI-assisted design and development to
          accelerate my prototyping and iterate faster, allowing me to push
          boundaries while keeping best-in-class engineering at the core.
        </p>
        <div className="craft-grid">
          <article className="tile">
            <span className="symbol">&lt;/&gt;</span>
            <h3>Frontend engineering</h3>
            <p>
              Architecting modular, maintainable interfaces with TypeScript, React, and Next.js—combining clean code patterns with AI-accelerated workflows.
            </p>
          </article>
          <article className="tile">
            <span className="symbol">✳</span>
            <h3>Interface craftsmanship</h3>
            <p>
              Translating visual concepts into responsive, accessible experiences—architected with TypeScript, React, and Next.js.
            </p>
          </article>
          <article className="tile">
            <span className="symbol">↗</span>
            <h3>Continuous improvement</h3>
            <p>
              Constantly testing assumptions and refining my workflow—leveraging new tools and AI to build faster, smarter, and more robust applications.
            </p>
          </article>
        </div>
        <Terminal />
      </div>
    </section>
  );
}
