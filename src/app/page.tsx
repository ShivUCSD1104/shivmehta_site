import { Hero } from "@/components/Hero";
import { Timeline } from "@/components/Timeline";
import { ProjectList } from "@/components/ProjectList";
import { experience, projects } from "@/data/timeline";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Timeline title="Recent History" entries={experience} />
      <ProjectList title="Highlighted Work" entries={projects} />
    </>
  );
}
