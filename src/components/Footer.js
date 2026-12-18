import "./Footer.css";

const email = "mingK22dev@gmail.com";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19 19 5M6 5h13v13" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title">
      <div className="rail">
        <h2 id="contact-title">연락처</h2>
        <a className="mail" href={"mailto:" + email}>{email} <Arrow /></a>
        <div className="footlinks">
          <a href="https://github.com/kmg22" target="_blank" rel="noopener noreferrer">
            GitHub <Arrow />
          </a>
          <a href="https://velog.io/@kmg22/about" target="_blank" rel="noopener noreferrer">
            Velog <Arrow />
          </a>
          <a href="#intro">맨 위로 ↑</a>
        </div>
      </div>
    </footer>
  );
}
