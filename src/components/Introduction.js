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
          비용과 운영 환경을 고려해, 안정적인 서비스를 설계하는 백엔드 개발자 김민경 입니다.<br />
          실서비스의 성능 병목을 해결하고, 반복되는 배포와 장애 분석 과정을 자동화했습니다.
        </p>
      </div>
      <div className="rail directory">
        {projects.map(({ id, number, name }) => (
          <a key={id} href={"#" + id}>
            <small>{number}</small>{name}<Arrow />
          </a>
        ))}
      </div>
    </div>
  );
}
