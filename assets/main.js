// Rimzo pages (ar + en). Contact details live on <body data-wa data-email>.
const body = document.body;

const wa = msg => `https://wa.me/${body.dataset.wa}?text=${encodeURIComponent(msg)}`;
document.querySelectorAll("[data-wa-msg]").forEach(a => { a.href = wa(a.dataset.waMsg); a.target = "_blank"; a.rel = "noopener"; });
document.querySelectorAll("[data-mail]").forEach(a => a.href = `mailto:${body.dataset.email}?subject=${encodeURIComponent(a.dataset.mail)}`);
document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

// a manual language switch beats the device language from now on (see the <head> script)
document.querySelectorAll("a[lang]").forEach(a => a.addEventListener("click", () => { try { localStorage.setItem("lang", a.lang); } catch {} }));

// reveal blocks as they scroll into view
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  io.unobserve(e.target);
}), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".rv").forEach(el => io.observe(el));
