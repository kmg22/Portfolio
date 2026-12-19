import { useEffect, useRef } from "react";
import { Arrow } from "./Icons";
import "./Introduction.css";

export default function Introduction({ projects }) {
  const cover = useRef(null);

  useEffect(() => {
    const update = () => {
      cover.current.style.setProperty("--glow-y", Math.min(72, window.scrollY * .18) + "px");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="cover" ref={cover}>
      <div className="rail lead">
        <h1>Backend Engineer<span>.</span></h1>
        <p>
          <strong>비용과 안정성을 함께 고려하는 백엔드 개발자 김민경입니다.</strong><br />
          실서비스의 성능 병목을 해결하고, 반복되는 배포와 장애 분석 과정을 자동화했습니다.
        </p>
      </div>
      <div className="rail directory">
        {projects.map(({ id, number, name }) => (
          <a key={id} href={"#" + id}>
            <small>{number}</small>{name}<Arrow />
          </a>
        ))}
        <a href="#more-projects">그 외 프로젝트<Arrow /></a>
      </div>
    </div>
  );
}
