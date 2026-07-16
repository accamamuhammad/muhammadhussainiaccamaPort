import { Badge } from "@/components/ui/badge";
import { about, metricBadges, metrics } from "@/lib/data";

export function AboutStop() {
  return (
    <div className="stop left" id="about">
      <span className="waypoint">{about.waypoint}</span>
      <span className="eyebrow">{about.eyebrow}</span>
      <h2>{about.heading}</h2>
      <p>{about.description}</p>
      <div className="metrics-grid">
        {metrics.map((metric) => (
          <div className="metric" key={metric.label}>
            <div className="value">{metric.value}</div>
            <div className="label">{metric.label}</div>
          </div>
        ))}
      </div>
      <div className="skill-grid" style={{ marginTop: 16 }}>
        {metricBadges.map((label) => (
          <Badge key={label}>{label}</Badge>
        ))}
      </div>
    </div>
  );
}
