import { projects, asset } from "../data/profile";
export function Work() {
  return (
    <section className="content" id="work">
      <div className="wrap">
        <div className="mono">
          <span className="accent">01</span> / Selected work
        </div>
        <h2>
          Selected work<span className="accent">.</span>
        </h2>
        <div className="flex flex-col gap-4">
          {projects.map((p, i) => (
            <article className="project" key={p.title}>
              <div className="art">
                  <div className="browser">
                    <div className="bar">● ● ● / CONCEPT PREVIEW</div>
                    <div className="browserbody">
                      <img
                    className="w-full rounded-lg"
                    src={
                      p.image
                    }
                    alt={p.title}
                  />
                    </div>
                  </div>
              </div>
              <div className="projectinfo">
                <div className="mono">
                  {String(i + 1).padStart(3, "0")} / PERSONAL PROJECT
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <a
                  className="textlink"
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.label} ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
