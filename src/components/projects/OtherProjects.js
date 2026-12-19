import { Arrow, TechIcon } from "../Icons";
import Screenshot from "../records/Screenshot";
import ProjectSkills from "./ProjectSkills";
import otherProjects from "./otherProjects.json";
import pipeline from "./llm-pipeline.webp";
import "./OtherProjects.css";

export { otherProjects };

const images = {
  pipeline: {
    src: pipeline,
    width: 1408,
    height: 698,
    caption: "LLM이 추천한 npm 패키지의 검증 과정",
    alt: "여러 언어 모델의 응답에서 패키지 이름을 추출한 뒤 npm 목록과 레지스트리에 대조해 등록 여부를 검증하는 과정",
  },
};

function ProjectEntry({ project }) {
  const { id, name, title, role, date, skills, description, image, github } = project;
  return (
    <details id={id}>
      <summary>
        <b>{name}</b>
        <span>{title}<small>{role}</small></span>
        <time>{date}</time>
      </summary>
      <div className="contribution">
        <ProjectSkills skills={skills} />
        <p>{description}</p>
        {image && <Screenshot {...images[image]} />}
        {github && (
          <a className="more" href={github} target="_blank" rel="noopener noreferrer"
            aria-label={name + " GitHub 새 창에서 열기"}>
            <TechIcon name="github" />GitHub <Arrow external />
          </a>
        )}
      </div>
    </details>
  );
}

export function OtherProjects() {
  return (
    <div className="project-library">
      <section id="more-projects" className="rail block" aria-labelledby="other-projects-title">
        <h2 id="other-projects-title">그 외 프로젝트</h2>
        {otherProjects.map(project => <ProjectEntry key={project.id} project={project} />)}
      </section>
    </div>
  );
}
