import { Arrow, TechIcon } from "../Icons";
import openLinkedDetails from "../openLinkedDetails";
import profile from "./profile.json";
import schoolLogo from "./ssu.png";
import "./Profile.css";

const { techStack, awards, activities } = profile;

function Education() {
  return (
    <section className="school" aria-label="학력과 장학금">
      <div className="education">
        <div className="degree">
          <img src={schoolLogo} width="209" height="42" alt="숭실대학교" />
          <h3>소프트웨어학부 <span>정보보호융합전공</span></h3>
          <p>2022.03 입학 · 2027.02 졸업 예정</p>
          <p>공학교육인증(ABEEK) <span>소프트웨어심화 프로그램 이수 예정</span></p>
        </div>
        <dl className="grades">
          <div><dt>전체 평점</dt><dd><b>4.31</b> / 4.5</dd></div>
          <div><dt>이수 학점</dt><dd><b>147</b> 학점</dd></div>
        </dl>
      </div>
      <div className="scholarship">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8.5" r="6.5" />
          <path d="m8.1 13.7-1.4 8 5.3-3 5.3 3-1.4-8M9.5 8.4l1.8 1.8 3.3-3.5" />
        </svg>
        <strong>국가우수장학금(이공계) 장학생 선발</strong>
        <span>과학기술정보통신부</span>
        <time dateTime="2024-11-20">2024.11</time>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section className="tech-stack" aria-labelledby="tech-stack-title">
      <h3 id="tech-stack-title">기술 스택</h3>
      <ul>
        {techStack.map(({ icon, name }) => (
          <li key={name}><TechIcon name={icon} /><span>{name}</span></li>
        ))}
      </ul>
    </section>
  );
}

function Awards({ projectIds }) {
  return (
    <section id="awards">
      <h3>수상 내역</h3>
      {awards.map(({ id, date, prize, event, project }) => {
        const linked = projectIds.has(id);
        const Row = linked ? "a" : "div";
        return (
          <Row key={id} className="award" href={linked ? "#" + id : undefined} onClick={linked ? openLinkedDetails : undefined}>
            <time dateTime={date.replace(".", "-")}>{date}</time>
            <strong>{prize}</strong>
            <span>{event}</span>
            <b>{project}{linked && <Arrow />}</b>
          </Row>
        );
      })}
    </section>
  );
}

function Activities({ projectIds }) {
  return (
    <section className="activity">
      <h3>주요 활동</h3>
      {activities.map(({ date, name, role, projects }) => (
        <div key={name}>
          <time>{date}</time>
          <p><b>{name}</b>{role}</p>
          <span className="related">
            {Object.entries(projects).map(([id, label]) => projectIds.has(id)
              ? <a key={id} href={"#" + id} onClick={openLinkedDetails}>{label}<Arrow /></a>
              : <span key={id}>{label}</span>
            )}
          </span>
        </div>
      ))}
    </section>
  );
}

function Credentials() {
  return (
    <div className="credentials">
      <section>
        <h3>자격증</h3>
        <div><b>정보처리기사</b><time dateTime="2025-12">2025.12</time></div>
        <div><b>TOPCIT <em>Level 3</em></b><time dateTime="2025-11">2025.11</time></div>
        <div><b>SQLD</b><time dateTime="2024-09">2024.09</time></div>
      </section>
      <section>
        <h3>어학</h3>
        <div><b>TOEIC Speaking <em>IH</em></b><time dateTime="2026-03">2026.03</time></div>
      </section>
    </div>
  );
}

export default function Profile({ projects }) {
  const projectIds = new Set(projects.map(({ id }) => id));
  return (
    <div className="bio">
      <section id="career" className="rail block" aria-labelledby="career-title">
        <h2 id="career-title">프로필</h2>
        <Education />
        <TechStack />
        <Awards projectIds={projectIds} />
        <Activities projectIds={projectIds} />
        <Credentials />
      </section>
    </div>
  );
}
