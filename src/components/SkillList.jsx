import SkillItem from "./SkillItem";

export default function SkillList({ skills }) {
  return (
    <section>
      <h2>Compétences</h2>
      <ul>
        {skills.map(skill => (
          <SkillItem key={skill.id} {...skill} />
        ))}
      </ul>
    </section>
  );
}