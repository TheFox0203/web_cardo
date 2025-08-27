const mToggle = document.getElementById("mToggle");
const mPanel = document.getElementById("mPanel");
mToggle?.addEventListener("click", () => mPanel.classList.toggle("open"));
document.getElementById("y")?.append(new Date().getFullYear());
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;
  const wrap = btn.closest(".tabs");
  wrap
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));
  wrap
    .querySelectorAll(".tab-panel")
    .forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  wrap.querySelector("#" + btn.dataset.tab)?.classList.add("active");
});
document.addEventListener("click", (e) => {
  const img = e.target.closest(".thumbs img");
  if (!img) return;
  const thumbs = img.closest(".thumbs");
  thumbs.querySelectorAll("img").forEach((i) => i.classList.remove("active"));
  img.classList.add("active");
  const main = thumbs.parentElement.querySelector(".gallery-main img");
  main.src = img.src;
  main.alt = img.alt;
});
