import { Skills } from "./Interactive";
export function Stack() {
  return (
    <section className="content" id="stack">
      <div className="wrap">
        <div className="mono">
          <span className="accent">03</span> / Technologies
        </div>
        <h2>
          Tools of the craft<span className="accent">.</span>
        </h2>
        <p>
          A blend of modern frontend technologies and AI-enabled creative
          workflows, from the first concept to the final interface.
        </p>
        <Skills />
        <div className="ai-panel">
          <div className="mono">
            <span className="accent">✳</span> / AI-augmented development
          </div>
          <h3>
            Creative intelligence.
            <br />
            Engineering intent<span className="accent">.</span>
          </h3>
          <p>
            I use AI as a creative and technical collaborator to explore ideas
            faster, prototype with confidence and refine the details that
            matter.
          </p>
          <div className="craft-grid ai-grid">
            <article className="tile">
              <span className="symbol">✳</span>
              <h3>AI-assisted design</h3>
              <p>
                Exploring visual directions, generating interface concepts and
                refining layouts into cohesive, purposeful digital experiences.
              </p>
            </article>
            <article className="tile">
              <span className="symbol">&lt;/&gt;</span>
              <h3>AI-assisted development</h3>
              <p>
                Using prompt-driven development (vibe coding) to accelerate
                prototyping, explore implementation options and iterate on
                frontend features.
              </p>
            </article>
            <article className="tile">
              <span className="symbol">✓</span>
              <h3>Human-led refinement</h3>
              <p>
                Keeping code understanding, maintainability, accessibility and
                testing at the center of the development process.
              </p>
            </article>
          </div>
          <div aria-label="Development workflow" className="ai-flow">
            <span>Ideate</span>
            <span>Prototype</span>
            <span>Refine</span>
            <span>Validate</span>
          </div>
        </div>
      </div>
    </section>
  );
}
