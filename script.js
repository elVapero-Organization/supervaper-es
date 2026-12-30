(() => {
  const $ = (s) => document.querySelector(s), modal = $("#ageModal"), yes = $("#yesBtn"), no = $("#noBtn");
  if (!modal.hidden) { document.body.style.overflow = "hidden"; yes.focus(); }
  yes.addEventListener("click", () => {
    try { localStorage.setItem("adulto", "si"); } catch (_) {}
    modal.hidden = true;
    document.body.style.overflow = "";
  });
  no.addEventListener("click", () => { location.href = "https://www.google.es"; });
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    (document.activeElement === yes ? no : yes).focus();
  });

  const burger = $("#hamburger"), nav = $("#nav");
  const menu = (open) => { nav.classList.toggle("active", open); burger.classList.toggle("active", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => menu(!nav.classList.contains("active")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });
})();
