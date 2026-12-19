import icons from "./technologies.svg";
import komodo from "./komodo.svg";

export function TechIcon({ name }) {
  if (name === "komodo") return <img className="brand-icon" src={komodo} alt="" />;
  return (
    <svg className="brand-icon" aria-hidden="true">
      <use href={icons + "#" + name} />
    </svg>
  );
}

export function Arrow({ external = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={external ? "M5 19 19 5M6 5h13v13" : "M12 3v17m-7-7 7 7 7-7"} />
    </svg>
  );
}
