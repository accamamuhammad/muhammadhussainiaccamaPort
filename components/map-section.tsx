import { AboutStop } from "@/components/about-stop";
import { BlogStop } from "@/components/blog-stop";
import { ExperienceStop } from "@/components/experience-stop";
import { SkillsStop } from "@/components/skills-stop";

export function MapSection() {
  return (
    <div className="map">
      <AboutStop />
      <ExperienceStop />
      <BlogStop />
      <SkillsStop />
    </div>
  );
}
