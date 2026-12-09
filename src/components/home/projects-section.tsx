import { ProjectCard } from "@/components/home/project-card";
import {
  HomeSection,
  SectionHeading,
} from "@/components/home/section-layout";
import { featuredProjects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <HomeSection id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work"
        description="A selection of projects that reflect my experience in web development and building practical digital products."
      />

      <div className="mt-10 space-y-8 sm:mt-12 sm:space-y-10">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
          />
        ))}
      </div>
    </HomeSection>
  );
}