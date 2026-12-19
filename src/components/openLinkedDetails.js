export default function openLinkedDetails(event) {
  const target = document.getElementById(event.currentTarget.hash.slice(1));
  if (target?.tagName !== "DETAILS") return;
  // Let anchor navigation use the final position, without the reveal offset.
  target.classList.remove("reveal", "reveal-pending");
  target.open = true;
}
