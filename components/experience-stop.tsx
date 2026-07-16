import { experience } from "@/lib/data";

export function ExperienceStop() {
  return (
    <div className="stop right" id="quest">
      <span className="waypoint">{experience.waypoint}</span>
      <span className="eyebrow">{experience.eyebrow}</span>
      <h2>{experience.heading}</h2>
      {experience.items.map((item) => (
        <div className="quest-item" key={item.role}>
          <div className="when">{item.when}</div>
          <h4>{item.role}</h4>
          <p>{item.detail}</p>
        </div>
      ))}
    </div>
  );
}
