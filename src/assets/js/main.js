// Vstupní bod. Každý modul má jednu odpovědnost a dostává jen prvky, se kterými pracuje.
import { initMobileNav } from "./modules/mobile-nav.js";
import { initScrollSpy } from "./modules/scroll-spy.js";
import { initReveal } from "./modules/reveal.js";

const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const navLinks = [...document.querySelectorAll("[data-nav-link]")];

if (toggle && nav) initMobileNav({ toggle, nav, links: navLinks });
initScrollSpy({ links: navLinks });
initReveal({ elements: document.querySelectorAll("[data-reveal]") });
