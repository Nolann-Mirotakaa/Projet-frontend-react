export default function SkillItem({ name, level }) {
  const stars =
    level === "advanced" ? "⭐⭐⭐" :
    level === "intermediate" ? "⭐⭐" :
    "⭐";

  return (
    <li>
      <strong>{name}</strong> — {stars}
    </li>
  );
}