export default function StudentProfile({ firstName, lastName, age, title, location, bio }) {
  return (
    <section>
      <h2>{firstName} {lastName}</h2>
      <p><strong>Âge :</strong> {age} ans</p>
      <p><strong>Titre :</strong> {title}</p>
      <p><strong>Localisation :</strong> {location}</p>
      <p>{bio}</p>
    </section>
  );
}