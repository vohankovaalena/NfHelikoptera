// Zvýrazní v menu odkaz na sekci, která je právě vidět (aria-current="location").
export function initScrollSpy({ links }) {
  const entries = links
    .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
    .filter(({ section }) => section);
  if (!entries.length || !("IntersectionObserver" in window)) return;

  const visible = new Set();

  function update() {
    // Aktivní je poslední sekce (v pořadí stránky), která je ve sledovaném pásu.
    const active = entries.filter(({ section }) => visible.has(section)).at(-1);
    entries.forEach(({ link }) => link.removeAttribute("aria-current"));
    active?.link.setAttribute("aria-current", "location");
  }

  const observer = new IntersectionObserver(
    (changes) => {
      changes.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
      });
      update();
    },
    // Sledovaný pás: horní třetina obrazovky pod hlavičkou.
    { rootMargin: "-20% 0px -65% 0px" },
  );

  entries.forEach(({ section }) => observer.observe(section));
}
