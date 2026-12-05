// Globální údaje webu: metadata, navigace, kontakty, sociální sítě.
// Každý údaj je tu jen jednou a šablony ho čtou odsud.

const EMAIL = "nfhelikoptera@gmail.com";

export default {
  lang: "cs",
  name: "Nadační fond Helikoptéra",
  title: "Nadace Helikoptéra | podpora dětí a rodin",
  description:
    "Nadace Helikoptéra Tomáše Součka podporuje děti, rodiny a komunity na jejich cestě vzhůru. Pomáháme lidem znovu se zvednout, růst a plnit si své sny.",
  // Plná adresa webu bez lomítka na konci (pro canonical a og:image).
  // V GitHub Actions ji nastaví workflow podle adresy GitHub Pages.
  url: (process.env.SITE_URL || "http://localhost:8080").replace(/\/$/, ""),
  googleSiteVerification: "eoQ3-3yu8XzjN232g0-xBHzul-MFWr40iqvN4U8NYAU",
  themeColor: "#c84869",

  nav: [
    { label: "O nás", href: "#ons" },
    { label: "Zakladatelé", href: "#zakladatel" },
    { label: "Jak pomoci", href: "#jakpomoci" },
    { label: "Zapojit se", href: "#zapojitse" },
    { label: "Kontakt", href: "#kontakt" },
  ],

  contact: {
    email: EMAIL,
    emailHref: `mailto:${EMAIL}`,
    phone: "721 307 532",
    phoneHref: "tel:+420721307532",
  },

  // Pořadí odpovídá původnímu webu (plovoucí lišta vpravo).
  social: [
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61584914120145",
    },
    { id: "x", label: "X (Twitter)", href: "https://x.com/helikopteranf" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/helikopteranf" },
  ],

  author: { name: "Alena Vohanková", href: "http://vohankova.cz" },
  copyrightYear: 2025,
};
