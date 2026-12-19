import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import Navbar from "./components/Navbar";

test("all navigation links point to mounted sections", () => {
  const { container } = render(<App />);
  const nav = within(screen.getByRole("navigation"));
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Backend Engineer.");
  expect(screen.getByText("비용과 안정성을 함께 고려하는 백엔드 개발자 김민경입니다.")).toBeVisible();
  expect(nav.getAllByRole("link").map(link => link.hash)).toEqual([
    "#projects", "#archive", "#career", "#contact",
  ]);
  expect(nav.getByText("개발 방식")).toHaveAttribute("href", "#archive");
  expect(screen.getByRole("region", { name: "개발 방식" })).toHaveAttribute("id", "archive");
  expect(nav.getByText("연락처")).toHaveAttribute("href", "#contact");
  for (const link of container.querySelectorAll('a[href^="#"]')) {
    expect(document.getElementById(link.hash.slice(1))).not.toBeNull();
  }
  expect(screen.getByText("mingK22dev@gmail.com")).toHaveAttribute(
    "href", "mailto:mingK22dev@gmail.com"
  );
});

test("Tikitak links to both technical details and shows the measured loading improvement", () => {
  const { container } = render(<App />);
  const project = container.querySelector("#tikitak");
  expect(container.querySelector(".directory a")).toHaveAttribute("href", "#tikitak");
  expect(project.querySelector(".facts")).toHaveTextContent("iOS · Android 출시");
  expect(project.querySelector(".facts")).toHaveTextContent("KUSITMS 33기 밋업 우수상");
  expect(project.querySelector("#consistency figcaption")).toHaveTextContent(/^피드 업로드 과정$/);
  const skills = within(project).getByRole("list", { name: "주요 역량" });
  expect(within(skills).getAllByRole("listitem").map(item => item.textContent)).toEqual([
    "#아키텍처설계", "#분산저장소", "#성능개선",
  ]);
  const benchmark = within(project.querySelector("#speed figure"));
  expect(benchmark.getByText("이미지 로딩 시간").parentElement).toHaveTextContent("89.52% 단축");
  expect(benchmark.getByText("이미지 전송량").parentElement).toHaveTextContent("98.64% 감소");
  fireEvent.click(within(project).getByText("Outbox를 이용한 파일 삭제와 재시도"));
  fireEvent.click(within(project).getByText("업로드 검증과 DB 잠금 범위"));
  expect(project.querySelector("#outbox[open] table")).toHaveTextContent("30분마다");
  expect(project.querySelector("#upload-lock[open]")).toHaveTextContent("FOR NO KEY UPDATE");
});

test("LG presents architecture, customer research and AI failure handling in order", () => {
  const { container } = render(<App />);
  const project = container.querySelector("#lge");
  const lg = within(project);
  expect(project.querySelector(".abstract")).toHaveTextContent(
    "LG닷컴의 제품 탐색 경험을 개선하는 기업 협력 과제 수행. 제품 사양과 구매 후기를 요약하는 AI API를 개발하고, 하이브리드 인프라를 설계했습니다."
  );
  expect(project.querySelector(".facts")).toHaveTextContent("기업협력 프로젝트 Best of the Best Award (대상)");
  expect(project.querySelector('a[href="#spec"]')).toBeNull();
  expect(lg.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/kusitms-lge-com/kusitms-lge-be");
  expect(lg.getAllByRole("heading", { level: 3 }).map(heading => heading.textContent)).toEqual([
    "서비스 아키텍처", "고객 관점의 문제 정의", "AI 요약 API 분리와 장애 대응",
  ]);
  expect(project.querySelector("#lge-architecture")).toHaveTextContent("월 비용을 약 30% 줄였습니다.");
  const insights = lg.getByRole("list", { name: "매장 인터뷰 분석" });
  expect(within(insights).getAllByRole("listitem")).toHaveLength(3);
  const collaboration = project.querySelector("#lge-research .comparison-design");
  expect(collaboration).toHaveTextContent("소통 채널");
  expect(collaboration).toHaveTextContent("Figma");
});

test("LG shows one product comparison screenshot at its original resolution", () => {
  const { container } = render(<App />);
  const section = container.querySelector("#lge-research");
  expect(container.querySelectorAll("#lge .view-proof")).toHaveLength(2);
  expect(container.querySelector("#lge-summary .view-proof")).toBeNull();
  const image = within(section).getByRole("button", { name: /제품 비교 프로토타입/ }).querySelector("img");
  expect(image).toHaveAttribute("width", "1080");
  expect(image).toHaveAttribute("height", "592");
  expect(section.querySelector("dialog")).toHaveAttribute("data-zoom", "original");
  expect(section.querySelector("dialog img").src).toBe(image.src);
});

test("LG explains the delayed product display and the outcome of separating AI summaries", () => {
  const { container } = render(<App />);
  const summary = container.querySelector("#lge-summary");
  expect(summary).toHaveTextContent(/늦게 표시되는 문제.*별도 API로 분리/);
  expect(summary).toHaveTextContent("구매 후기 원문은 바로 확인");
  expect(summary).toHaveTextContent("Fallback");
  expect(summary).toHaveTextContent("TTL 캐시와 동시 요청 제어");
  expect(summary.querySelector("details")).toBeNull();
});

test("the home server links its port conflict case to the incident response record", () => {
  const { container } = render(<App />);
  const project = container.querySelector("#homeserver");
  expect(project.querySelector(".project-skills")).toHaveTextContent("#도전");
  expect(project).not.toHaveTextContent("Komodo");
  expect(project.querySelector("#proxy-routing")).toHaveTextContent("80·443");
  expect(project.querySelector(".port-trace")).toHaveTextContent(/백엔드.*로그.*인증서.*포트 점유/);
  expect(project.querySelector(".proxy-routes")).toHaveTextContent(/NodePort.*Traefik/);

  const link = within(project).getByRole("link", { name: /장애 대응/ });
  const record = container.querySelector("#incident");
  expect(link).toHaveAttribute("href", "#incident");
  expect(record).not.toHaveAttribute("open");
  fireEvent.click(link);
  expect(record).toHaveAttribute("open");
  expect(container.querySelectorAll("#archive details[open]")).toHaveLength(1);
});

test("home server monitoring keeps external availability checks independent of the AI analysis queue", () => {
  const { container } = render(<App />);
  const map = container.querySelector("#monitoring .monitor-map");
  expect(map.querySelector(".monitor-internal")).toHaveTextContent(/Prometheus.*Alertmanager/);
  expect(map.querySelector(".monitor-analysis")).toHaveTextContent(/이벤트 수신부.*RabbitMQ.*AI 에이전트.*Discord/);
  expect(map.querySelector(".monitor-external")).toHaveTextContent(/Uptime.*Discord/);
  expect(map.querySelector(".monitor-external")).not.toHaveTextContent("RabbitMQ");
});

test("the Terraform viewer uses the original capture at native resolution", () => {
  const { container } = render(<App />);
  const record = container.querySelector("#terraform");
  const image = record.querySelector(".view-proof img");
  expect(image).toHaveAttribute("width", "1592");
  expect(image).toHaveAttribute("height", "838");
  expect(record.querySelector("dialog")).toHaveAttribute("data-zoom", "original");
  expect(record.querySelector("dialog img").src).toBe(image.src);
});

test("other projects include the NoBoss repository, Wadadak cluster design and package hallucination study", () => {
  const { container } = render(<App />);
  const other = container.querySelector("#more-projects");
  expect(other.querySelectorAll("details")).toHaveLength(8);
  expect(other.querySelector("#noboss a")).toHaveAttribute("href", "https://github.com/SSU-UNITHON-2026/NoBoss-BE");
  expect(other.querySelector('#wadadak a[href="#spec"]')).toBeNull();
  expect(other.querySelector("#wadadak")).toHaveTextContent(/Tailscale VPN.*k3s.*다른 노드/);
  expect(other.querySelector("#llm-check summary")).toHaveTextContent("패키지 환각");
  expect(other.querySelector("#llm-check img")).toHaveAttribute("width", "1408");
});

test("project descriptions introduce the service or simulation before the implementation", () => {
  const { container } = render(<App />);
  const introduction = id => container.querySelector("#" + id + " p").textContent.split("\n")[0];
  expect(introduction("checktime")).toMatch(/서버 시각/);
  expect(introduction("insea")).toMatch(/낚시터.*물때/);
  expect(introduction("v2x")).toMatch(/긴급차량.*통신.*시뮬레이션/);
  expect(container.querySelector("#v2x p")).toHaveTextContent(/도로망.*시나리오.*SUMO.*Veins/);
  expect(introduction("upc")).toMatch(/컴퓨터 부품.*검색.*추천/);
  expect(container.querySelector("#upc p")).toHaveTextContent(/사용자 기반 협업 필터링.*TF-IDF.*KNN.*찜 목록/);
  expect(introduction("sign-language")).toMatch(/손동작.*텍스트.*번역/);
});

test("the testing record connects the research experience to the use of fixtures", () => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByText("테스트"));
  const intro = container.querySelector("#upload-tests[open] .record-body p");
  expect(intro).toHaveTextContent(/학부연구생.*Fuzzing.*경곗값.*잘못된 입력/);
  expect(intro).toHaveTextContent(/객체 생성 코드.*Fixture.*재사용/);
});

test("the profile lists qualifications and links awards and activities to available projects", () => {
  const { container } = render(<App />);
  const profile = within(screen.getByRole("region", { name: "프로필" }));
  expect(profile.getByText(/국가우수장학금/)).toBeVisible();
  expect(profile.getByText("TOPCIT")).toHaveTextContent("Level 3");
  expect(profile.getAllByRole("listitem")).toHaveLength(12);
  expect(profile.getAllByRole("link", { name: /Tikitak/ })).toHaveLength(2);
  expect(profile.getByRole("link", { name: /LG닷컴 제품 탐색/ })).toHaveAttribute("href", "#lge");
  expect(profile.getAllByRole("link", { name: /홈서버/ })).toHaveLength(2);
  fireEvent.click(profile.getByRole("link", { name: /수어 번역기/ }));
  expect(container.querySelector("#sign-language")).toHaveAttribute("open");
});

test("the shortcuts follow mounted projects and close on Escape", () => {
  render(
    <>
      <Navbar />
      <section id="projects"><article id="tikitak" /></section>
      <section id="archive" />
      <section id="career" />
      <footer id="contact" />
    </>
  );
  const links = within(screen.getByRole("navigation")).getAllByRole("link");
  expect(links.map(link => link.hash)).toEqual(["#projects", "#archive", "#career", "#contact"]);
  const toggle = screen.getByRole("button", { name: "프로젝트 바로가기" });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByText("Tikitak")).toHaveAttribute("href", "#tikitak");
  expect(screen.queryByText("홈서버")).toBeNull();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("the header shows the project at its start, switches at the next project and clears at the end", () => {
  const { container } = render(
    <>
      <Navbar />
      <section id="projects">
        <article className="project" id="tikitak">
          <div className="rail">
            <div className="project-intro"><h2><img src="/logo.png" alt="" />Tikitak</h2></div>
          </div>
        </article>
        <article className="project" id="lge">
          <div className="project-intro"><h2>LG전자 × KUSITMS</h2></div>
        </article>
        <section id="more-projects" />
      </section>
    </>
  );
  let y = 0;
  function position(selector, top, bottom) {
    container.querySelector(selector).getBoundingClientRect = () => ({ top: top - y, bottom: bottom - y });
  }
  screen.getByRole("banner").getBoundingClientRect = () => ({ bottom: 64 });
  position("#tikitak", 200, 1000);
  position("#tikitak h2", 290, 330);
  position("#lge", 1000, 1800);
  position("#lge h2", 1090, 1130);
  const indicator = container.querySelector(".project-indicator");
  function scrollTo(offset) {
    y = offset;
    fireEvent.scroll(window);
    return indicator.querySelector(".is-current");
  }
  expect(scrollTo(134)).toBeNull();
  expect(scrollTo(135.6)).toHaveTextContent("Tikitak");
  expect(scrollTo(136)).toHaveTextContent("Tikitak");
  expect(indicator.querySelector(".is-current img")).toHaveAttribute("alt", "");
  expect(scrollTo(934)).toHaveTextContent("Tikitak");
  expect(scrollTo(936)).toHaveTextContent("LG전자 × KUSITMS");
  expect(scrollTo(1736)).toBeNull();
  expect(scrollTo(500)).toHaveTextContent("Tikitak");
  expect(scrollTo(0)).toBeNull();
});

test("records open independently and the dashboard uses the original resolution", () => {
  const { container } = render(<App />);
  const summaries = container.querySelectorAll("#archive summary");
  expect(summaries).toHaveLength(5);
  fireEvent.click(screen.getByText("Git"));
  fireEvent.click(screen.getByText("장애 대응"));
  expect(container.querySelectorAll("#archive details[open]")).toHaveLength(2);
  const grafana = container.querySelector("#incident .view-proof img");
  expect(grafana).toHaveAttribute("width", "988");
  expect(grafana).toHaveAttribute("height", "1400");
  fireEvent.click(screen.getByText("Git"));
  expect(container.querySelector("#incident")).toHaveAttribute("open");
});
