import { skillsSection, tech } from "@/lib/data";

export function SkillsStop() {
  const tickerItems = [...tech, ...tech];

  return (
    <div className="stop right dark" id="stack">
      <span className="waypoint">{skillsSection.waypoint}</span>
      <span className="eyebrow" style={{ color: "var(--cyan)" }}>
        {skillsSection.eyebrow}
      </span>
      <h2>{skillsSection.heading}</h2>
      <p>{skillsSection.description}</p>
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {tickerItems.map((item, i) => (
            <span className="ticker-item" key={`${item}-${i}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="skill-grid">
        {tech.map((item) => (
          <span className="skill" key={item}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
