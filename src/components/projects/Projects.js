import Tikitak from "./Tikitak";
import tikitakLogo from "./tikitak-logo.webp";
import "./Projects.css";

export const projects = [
  {
    id: "tikitak",
    name: "Tikitak",
    number: "01",
    category: "팀 사진 공유 앱",
    logo: tikitakLogo,
    skills: ["아키텍처설계", "성능개선", "협업과리더십"],
    description: "함께 찍은 사진을 피드와 지도에서 공유하는 서비스.\n소셜 로그인과 이미지 처리 로직을 담당하고, 서비스 아키텍처를 설계했습니다.",
    facts: {
      기간: "2026.03 – 현재",
      역할: "백엔드 파트 리더 · 8인 팀",
      운영: "iOS · Android 출시",
      수상: "KUSITMS 밋업 우수상",
    },
    Details: Tikitak,
  },
];

function ProjectIntro({ number, category, logo, name, skills, description, facts }) {
  return (
    <div className="project-intro">
      <div>
        <div className="topline"><span>{number}</span>{category}</div>
        <h2><img className="project-mark" src={logo} alt="" />{name}</h2>
        <ul className="project-skills" aria-label="주요 역량">
          {skills.map(skill => <li key={skill}><span aria-hidden="true">#</span>{skill}</li>)}
        </ul>
        <p className="abstract">{description}</p>
      </div>
      <dl className="facts">
        {Object.entries(facts).map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-label="프로젝트">
      {projects.map(({ id, Details, ...intro }) => (
        <article key={id} id={id} className="project block">
          <div className="rail">
            <ProjectIntro {...intro} />
            <Details />
          </div>
        </article>
      ))}
    </section>
  );
}
