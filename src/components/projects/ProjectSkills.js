export default function ProjectSkills({ skills }) {
  return (
    <ul className="project-skills" aria-label="주요 역량">
      {skills.map(skill => <li key={skill}><span aria-hidden="true">#</span>{skill}</li>)}
    </ul>
  );
}
