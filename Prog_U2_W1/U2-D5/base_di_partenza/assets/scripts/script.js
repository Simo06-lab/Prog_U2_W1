const nav = document.querySelector(".nav_bar");
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY >= header.offsetHeight) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});
const m = document.querySelectorAll('svg g[opacity="0"]');

m.forEach((g) => {
  const delay = Math.random() * 10;
  g.style.animation = "appear 10s infinite ";
  g.style.animationDelay = `${delay}s`;
});
