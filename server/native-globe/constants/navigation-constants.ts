import {ff,rows} from "./ff-data";
export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },

  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
].filter(x=>x.href==="#home"||(x.href==="#about"&&!!(ff.bio||ff.skills))||(x.href==="#work"&&rows("projects").length>0)||(x.href==="#contact"&&!!ff.email));

export const NAV_OFFSET = 72;

export const NAV_OBSERVER_OPTIONS: IntersectionObserverInit = {
  rootMargin: "-40% 0px -50% 0px",
  threshold: [0, 0.25, 0.5, 0.75, 1],
};

export const NAV_SCROLLED_AT = 20;
