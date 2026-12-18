import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import Navbar from "./components/Navbar";

test("all navigation links point to mounted sections", () => {
  const { container } = render(<App />);
  const nav = within(screen.getByRole("navigation"));
  expect(nav.getByText("개발 기록")).toHaveAttribute("href", "#archive");
  expect(nav.getByText("연락처")).toHaveAttribute("href", "#contact");
  for (const link of container.querySelectorAll('a[href^="#"]')) {
    expect(document.getElementById(link.hash.slice(1))).not.toBeNull();
  }
  expect(screen.getByText("mingK22dev@gmail.com")).toHaveAttribute(
    "href", "mailto:mingK22dev@gmail.com"
  );
});

test("the shortcuts follow mounted projects and close on Escape", () => {
  render(
    <>
      <Navbar />
      <section id="projects"><article id="tikitak" /></section>
      <section id="career" />
    </>
  );
  const toggle = screen.getByRole("button", { name: "프로젝트 바로가기" });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByText("Tikitak")).toHaveAttribute("href", "#tikitak");
  expect(screen.queryByText("홈서버")).toBeNull();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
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
