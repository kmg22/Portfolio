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
  expect(project.querySelector(".project-skills").children).toHaveLength(3);
  const benchmark = within(project.querySelector("#speed figure"));
  expect(benchmark.getByText("이미지 로딩 시간").parentElement).toHaveTextContent("89.52% 단축");
  expect(benchmark.getByText("이미지 전송량").parentElement).toHaveTextContent("98.64% 감소");
  fireEvent.click(within(project).getByText("Outbox를 이용한 파일 삭제와 재시도"));
  fireEvent.click(within(project).getByText("업로드 검증과 DB 잠금 범위"));
  expect(project.querySelector("#outbox[open] table")).toHaveTextContent("30분마다");
  expect(project.querySelector("#upload-lock[open]")).toHaveTextContent("FOR NO KEY UPDATE");
});

test("the profile lists qualifications and links awards and activities to available projects", () => {
  render(<App />);
  const profile = within(screen.getByRole("region", { name: "프로필" }));
  expect(profile.getByText(/국가우수장학금/)).toBeVisible();
  expect(profile.getByText("TOPCIT")).toHaveTextContent("Level 3");
  expect(profile.getAllByRole("listitem")).toHaveLength(12);
  expect(profile.getAllByRole("link", { name: /Tikitak/ })).toHaveLength(2);
  expect(profile.getByText("LG닷컴 제품 탐색")).toBeVisible();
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
