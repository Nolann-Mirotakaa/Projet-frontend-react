export default function ProjectCard({ name, tech, description }) {
  return (
    <article>
      <h3>{name}</h3>
      <p><strong>Technologie principale :</strong> {tech}</p>
      <p>{description}</p>
    </article>
  );
}