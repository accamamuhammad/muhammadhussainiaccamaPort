import { levelSelect, projects } from "@/lib/data";

export function LevelSelect() {
  return (
    <section className="level-select" id="levels">
      <div className="ls-head">
        <span className="eyebrow" style={{ color: "var(--cyan)" }}>
          {levelSelect.eyebrow}
        </span>
        <h2>{levelSelect.heading}</h2>
        <p>{levelSelect.description}</p>
      </div>
      <div className="cab-row">
        {projects.map((project) => (
          <div className="cab" key={project.slot}>
            <div className="cab-marquee">
              <span>{project.title}</span>
              <span>{project.index}</span>
            </div>
            <div className="cab-screen">
              <iframe
                src={project.url}
                loading="lazy"
                title={`${project.title} live preview`}
              />
              <div className="scanline" />
              <a
                className="insert-coin"
                href={project.url}
                target="_blank"
                rel="noopener"
              >
                <span>▸ INSERT COIN</span>
              </a>
            </div>
            <div className="cab-body">
              <span className="slot">{project.slot}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a
                className="direct"
                href={project.url}
                target="_blank"
                rel="noopener"
              >
                Open live →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
