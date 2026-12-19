import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Arrow } from "./Icons";
import "./Navbar.css";
import "./ProjectIndicator.css";

const sections = [
  { id: "projects", label: "프로젝트" },
  { id: "archive", label: "개발 방식" },
  { id: "career", label: "프로필" },
  { id: "contact", label: "연락처" },
];

const shortcuts = [
  { id: "tikitak", label: "Tikitak" },
  { id: "lge", label: "LG전자 × KUSITMS" },
  { id: "homeserver", label: "홈서버" },
  { id: "more-projects", label: "그 외 프로젝트" },
];

function ProjectMenu({ children, links }) {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const toggle = useRef(null);
  const timer = useRef();
  const hovering = useRef(false);

  function show(next, preview = false) {
    clearTimeout(timer.current);
    hovering.current = preview;
    setOpen(next);
  }

  useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!menu.current.contains(event.target)) show(false);
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      if (menu.current.contains(document.activeElement)) toggle.current.focus();
      show(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function moveFocus(event) {
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    const items = [...menu.current.querySelectorAll("#project-links a")];
    const current = items.indexOf(document.activeElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    const next = current < 0 ? (step > 0 ? 0 : items.length - 1) : current + step;
    show(true);
    requestAnimationFrame(() => items[(next + items.length) % items.length].focus());
  }

  return (
    <div
      className="project-nav"
      ref={menu}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        clearTimeout(timer.current);
        if (!open) show(true, true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        timer.current = setTimeout(() => {
          if (!menu.current?.querySelector(":focus-visible")) show(false);
        }, 150);
      }}
      onKeyDown={moveFocus}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) show(false);
      }}
      onClick={(event) => {
        if (event.target.closest("a")) show(false);
      }}
    >
      {children}
      <button type="button" ref={toggle} className="project-toggle"
        aria-label="프로젝트 바로가기" aria-controls="project-links" aria-expanded={open}
        onClick={() => show(hovering.current || !open)}
      >
        <span>프로젝트</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg>
      </button>
      <div id="project-links" hidden={!open}>
        {links.map(({ id, label }) => (
          <a key={id} href={"#" + id}>
            {label}
            <Arrow />
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Navbar() {
  const header = useRef(null);
  const [links, setLinks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [reading, setReading] = useState();
  const [active, setActive] = useState("");

  useLayoutEffect(() => {
    // Only offer shortcuts to sections present in this build.
    const mounted = ({ id }) => document.getElementById(id);
    const visible = sections.filter(mounted);
    setLinks(visible);
    const featured = [];
    const available = shortcuts.filter(mounted).map(link => {
      const project = mounted(link);
      const title = project.querySelector(".project-intro h2");
      if (!title) return link;
      featured.push(project);
      return { ...link, title: title.textContent.trim(), logo: title.querySelector("img")?.src };
    });
    setProjects(available);

    const bar = header.current;
    function update() {
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, window.scrollY);
      const edge = bar.getBoundingClientRect().bottom;
      // Anchor navigation can leave a fraction of a pixel below the header.
      const start = edge + 1;
      const project = featured.find(article => {
        const { top, bottom } = article.getBoundingClientRect();
        return top <= start && bottom > start;
      });
      let current = "";
      for (const { id } of visible) {
        if (document.getElementById(id).getBoundingClientRect().top <= edge + 38) {
          current = id;
        }
      }
      if (end <= 1 && window.location.hash === "#contact") current = "contact";
      if (end > 1 && y >= end - 1) current = "contact";
      bar.style.setProperty("--progress", end > 0 ? Math.min(1, y / end) : 0);
      setReading(project?.id);
      setActive(current);
    }
    update();
    const observer = window.ResizeObserver && new ResizeObserver(update);
    observer?.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  return (
    <header className="masthead" ref={header}>
      <div className="rail">
        <a className="name" href="#intro" aria-label="김민경, 처음으로">김민경</a>
        <span className="project-indicator" aria-hidden="true">
          {projects.map(({ id, title, logo }) => title && (
            <span key={id} className={reading === id ? "is-current" : undefined}>
              {logo && <img src={logo} alt="" />}{title}
            </span>
          ))}
        </span>
        <nav aria-label="메인 메뉴">
          {links.map(({ id, label }) => {
            const link = (
              <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>
                {label}
              </a>
            );
            return id === "projects" && projects.length
              ? <ProjectMenu key={id} links={projects}>{link}</ProjectMenu>
              : link;
          })}
        </nav>
      </div>
      <span className="read-line" aria-hidden="true" />
    </header>
  );
}
