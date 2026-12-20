document.addEventListener("DOMContentLoaded", () => {
  const loader = document.querySelector(".page-loader");
  window.addEventListener("load", () => setTimeout(() => loader?.classList.add("loaded"), 300));
  setTimeout(() => loader?.classList.add("loaded"), 1800);
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  menuButton?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const progress = document.querySelector(".scroll-progress");
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
  };
  addEventListener("scroll", update, {passive:true}); update();
  const buttons = document.querySelectorAll(".filter-button");
  const cards = document.querySelectorAll(".article-card");
  buttons.forEach(button => button.addEventListener("click", () => {
    buttons.forEach(b => b.classList.toggle("active", b === button));
    const filter = button.dataset.filter;
    cards.forEach(card => card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter));
  }));
});