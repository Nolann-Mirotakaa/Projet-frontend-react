import Header from "./components/Header";
import StudentProfile from "./components/StudentProfile";
import SkillList from "./components/SkillList";
import ProjectList from "./components/ProjectList";
import Footer from "./components/Footer";

function App() {
  const student = {
    firstName: "Nolann",
    lastName: "CHAUVEAUD",
    age: 20,
    title: "Étudiant en Bachelor Informatique Systèmes & Réseaux",
    location: "Elancourt (78)",
    bio:
      "Étudiant en Bachelor informatique systèmes et réseaux à l'École Hexagone. " +
      "Souhaite poursuivre en master Architecture des Systèmes d'Information et développement logiciel. " +
      "Actuellement à la recherche d'une alternance de 3 ans pour la rentrée 2026."
  };

  const skills = [
    { id: 1, name: "Administration systèmes Windows & Linux", level: "advanced" },
    { id: 2, name: "Supervision et maintenance des SI", level: "advanced" },
    { id: 3, name: "Réseaux informatiques", level: "intermediate" },
    { id: 4, name: "Python (POO, JSON)", level: "intermediate" },
    { id: 5, name: "SQL (bases relationnelles)", level: "intermediate" },
    { id: 6, name: "C++ (bases)", level: "beginner" },
    { id: 7, name: "HTML / CSS / Bootstrap", level: "intermediate" },
    { id: 8, name: "Symfony", level: "intermediate" }
  ];

  const projects = [
    {
      id: 1,
      name: "Jeu de mémoire interactif (Jeu Simon)",
      tech: "Arduino, C++",
      description:
        "Programmation du jeu avec séquences lumineuses et sonores, gestion des entrées/sorties, " +
        "conception et impression 3D du boîtier, documentation complète."
    },
    {
      id: 2,
      name: "Stage Ministère des Armées",
      tech: "Systèmes d'information",
      description:
        "Acculturation à l'architecture d'un SI, mise en œuvre et exploitation, administration et supervision des SI."
    }
  ];

  return (
    <div>
      <Header />
      <StudentProfile {...student} />
      <SkillList skills={skills} />
      <ProjectList projects={projects} />
      <Footer />
    </div>
  );
}

export default App;