import { Arrow } from "./Icons";
import "./Footer.css";

const email = "mingK22dev@gmail.com";

export default function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title">
      <div className="rail">
        <h2 id="contact-title">연락처</h2>
        <a className="mail" href={"mailto:" + email}>{email} <Arrow external /></a>
        <div className="footlinks">
          <a href="https://github.com/kmg22" target="_blank" rel="noopener noreferrer">
            GitHub <Arrow external />
          </a>
          <a href="https://velog.io/@kmg22/about" target="_blank" rel="noopener noreferrer">
            Velog <Arrow external />
          </a>
          <a href="#intro">맨 위로 ↑</a>
        </div>
      </div>
    </footer>
  );
}
