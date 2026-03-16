import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects }) {
  return (
    <section>
      <h2>Projets</h2>
      {projects.map(project => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </section>
  );
}