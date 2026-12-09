import { AboutSection } from "@/components/home/about-section";
import { ContactSection } from "@/components/home/contact-section";
import { EducationSection } from "@/components/home/education-section";
import { ExperienceSection } from "@/components/home/experience-section";
import { HeroSection } from "@/components/home/hero-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { SkillsSection } from "@/components/home/skills-section";
import { TrainingSection } from "@/components/home/training-section";
import {
  SectionStack,
  type StackItem,
} from "@/components/home/section-stack";

export default function HomePage() {
  const sections: StackItem[] = [
    { id: "home", content: <HeroSection /> },
    { id: "about", content: <AboutSection /> },
    { id: "education", content: <EducationSection /> },
    { id: "projects", content: <ProjectsSection /> },
    { id: "experience", content: <ExperienceSection /> },
    { id: "training", content: <TrainingSection /> },
    { id: "skills", content: <SkillsSection /> },
    { id: "contact", content: <ContactSection /> },
  ];

  return (
    <main>
      <SectionStack items={sections} />
    </main>
  );
}