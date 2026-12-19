import { useEffect } from "react";

export default function useScrollReveal() {
  useEffect(() => {
    if (!window.IntersectionObserver) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = document.querySelectorAll(
      ".project-intro, .chapter > h3, .chapter > p, .illustrated > div, figure, .life, " +
      "#archive details, .school, .tech-stack, .award, .activity > div, .credentials > section, footer .rail"
    );
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("reveal-pending");
        observer.unobserve(entry.target);
      }
    });

    function reset() {
      observer.disconnect();
      elements.forEach(element => {
        const pending = !motion.matches && element.getBoundingClientRect().top >= window.innerHeight;
        element.classList.toggle("reveal", pending);
        element.classList.toggle("reveal-pending", pending);
        if (pending) observer.observe(element);
      });
    }

    reset();
    motion.addEventListener("change", reset);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", reset);
    };
  }, []);
}
