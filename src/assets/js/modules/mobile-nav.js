// Mobilní menu: otevření/zavření, Escape, klik mimo, zavření po výběru odkazu.
const DESKTOP_QUERY = "(min-width: 64em)";

export function initMobileNav({ toggle, nav, links }) {
  const desktop = window.matchMedia(DESKTOP_QUERY);
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

  function setOpen(open, { restoreFocus = false } = {}) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.toggleAttribute("data-open", open);
    // Fokus až po vykreslení, kdy je panel viditelný.
    if (open) requestAnimationFrame(() => links[0]?.focus());
    else if (restoreFocus) toggle.focus();
  }

  toggle.addEventListener("click", () => setOpen(!isOpen()));
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) setOpen(false, { restoreFocus: true });
  });

  document.addEventListener("click", (event) => {
    if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });

  desktop.addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });
}
