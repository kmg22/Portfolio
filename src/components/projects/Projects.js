import Tikitak from "./Tikitak";
import tikitakLogo from "./tikitak-logo.webp";
import LgElectronics from "./LgElectronics";
import lgLogo from "./lg-symbol.jpg";
import HomeServer from "./HomeServer";
import serverLogo from "./server.svg";
import { OtherProjects, otherProjects } from "./OtherProjects";
import ProjectSkills from "./ProjectSkills";
import "./Projects.css";

export const projects = [
  {
    id: "tikitak",
    name: "Tikitak",
    number: "01",
    category: "팀 사진 공유 앱",
    logo: tikitakLogo,
    skills: ["아키텍처설계", "분산저장소", "성능개선"],
    description: "함께 찍은 사진을 피드와 지도에서 공유하는 서비스.\n소셜 로그인과 이미지 처리 로직을 담당하고, 서비스 아키텍처를 설계했습니다.",
    facts: {
      기간: "2026.03 – 현재",
      역할: "백엔드 파트 리더 · 8인 팀",
      운영: "iOS · Android 출시",
      수상: "KUSITMS 33기 밋업 우수상",
    },
    Details: Tikitak,
  },
  {
    id: "lge",
    name: "LG전자 × KUSITMS",
    number: "02",
    category: "LG닷컴 제품 탐색 개선",
    logo: lgLogo,
    skills: ["고객중심사고", "직군간협업", "비용최적화"],
    description: "LG닷컴의 제품 탐색 경험을 개선하는 기업 협력 과제 수행.\n제품 사양과 구매 후기를 요약하는 AI\u00a0API를\u00a0개발하고, 하이브리드\u00a0인프라를\u00a0설계했습니다.",
    facts: {
      기간: "2026.02 – 2026.03",
      역할: "백엔드 파트 리더 · 8인 팀",
      결과: "프로토타입 시연",
      수상: "기업협력 프로젝트\nBest of the Best Award (대상)",
    },
    Details: LgElectronics,
  },
  {
    id: "homeserver",
    name: "홈서버",
    number: "03",
    category: "서비스 인프라 구축·운영",
    logo: serverLogo,
    skills: ["인프라설계", "운영자동화", "도전"],
    description: "클라우드 비용을 줄이고 인프라를 직접 운영하기 위해 구축한 홈서버.\n접속 장애를 계기로 요청 경로를 정비하고 초기 점검을 자동화했습니다.",
    facts: {
      기간: "2025.09 – 현재",
      역할: "개인 서버 구축 및 운영",
      활동: "4인 서버 스터디 주도",
      수상: "숭실대학교 학습공동체 최우수상",
    },
    Details: HomeServer,
  },
];

export const allProjects = [...projects, ...otherProjects];

function ProjectIntro({ number, category, logo, name, skills, description, facts }) {
  return (
    <div className="project-intro">
      <div>
        <div className="topline"><span>{number}</span>{category}</div>
        <h2><img className="project-mark" src={logo} alt="" />{name}</h2>
        <ProjectSkills skills={skills} />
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
      <OtherProjects />
    </section>
  );
}
