import { HomeSection, SectionHeading } from "@/components/home/section-layout";
import { skillGroups } from "@/data/skills";

export function SkillsSection() {
  return (
    <HomeSection id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="Technologies I work with"
        description="Tools and technologies I have used across academic, internship, and personal projects."
      />

      <dl className="mt-10 border-t border-border sm:mt-12">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="grid gap-3 border-b border-border py-6 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-10 sm:py-7"
          >
            <dt className="font-medium text-foreground">
              {group.category}
            </dt>

            <dd className="break-words leading-7 text-muted-foreground [overflow-wrap:anywhere]">
              {group.skills.join(" · ")}
            </dd>
          </div>
        ))}
      </dl>
    </HomeSection>
  );
}
