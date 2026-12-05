// Jemné objevení prvků při scrollování. CSS animuje jen bez prefers-reduced-motion.
export function initReveal({ elements }) {
  const items = [...elements];
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (changes) => {
      changes.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add("is-visible");
        observer.unobserve(target);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
  );

  items.forEach((el) => observer.observe(el));
}
