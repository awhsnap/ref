// Landing page: parallax layers, reveal-on-scroll and the branded-card demo.
"use strict";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Sticky nav gets a background once you scroll.
const nav = document.getElementById("nav");
const onNav = () => nav.classList.toggle("scrolled", window.scrollY > 20);
onNav();
window.addEventListener("scroll", onNav, { passive: true });

// Parallax: each [data-speed] element moves at a fraction of the scroll,
// measured from where its section sits in the viewport.
const layers = [...document.querySelectorAll("[data-speed]")];
let ticking = false;
function parallax() {
  ticking = false;
  const vh = window.innerHeight;
  for (const el of layers) {
    const section = el.closest("section") || el.parentElement;
    const rect = section.getBoundingClientRect();
    if (rect.bottom < -200 || rect.top > vh + 200) continue;
    const offset = (rect.top + rect.height / 2 - vh / 2) * Number(el.dataset.speed);
    el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  }
}
if (!reduceMotion) {
  parallax();
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });
  window.addEventListener("resize", parallax);
}

// Fade sections in as they scroll into view.
const reveals = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  reveals.forEach((el) => el.classList.add("in"));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  reveals.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
}

// Branded referral card demo. All sample businesses are made up.
const BRANDS = {
  auto: { logo: "SM", name: "Sunset Motors", color: "#1f5eff", from: "Maria sent you", offer: "$200 off your next car", text: "Maria bought her Tacoma from Jordan and thinks you'll love the experience too.", btn: "Claim my $200" },
  food: { logo: "LK", name: "Lotus Kitchen", color: "#e0582f", from: "Dev sent you", offer: "$10 off your first order", text: "Dev orders the spicy noodles every Friday. Your first takeout order is on us, up to $10.", btn: "Get my $10" },
  salon: { logo: "GS", name: "Glow Studio", color: "#c026d3", from: "Priya sent you", offer: "20% off your first visit", text: "Priya loves her stylist here. Book your first cut or color and save 20%.", btn: "Book & save 20%" },
  home: { logo: "PP", name: "Peak Plumbing", color: "#0f9d58", from: "Sam sent you", offer: "$50 off any service call", text: "Sam's water heater was fixed same day. Neighbors get $50 off their first job.", btn: "Claim $50 off" },
};
const card = document.getElementById("ref-card");
const set = (id, v) => (document.getElementById(id).textContent = v);
function showBrand(key) {
  const b = BRANDS[key];
  if (!b) return;
  card.style.setProperty("--c", b.color);
  set("rc-logo", b.logo); set("rc-name", b.name); set("rc-from", b.from);
  set("rc-offer", b.offer); set("rc-text", b.text); set("rc-btn", b.btn);
  card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap");
  document.querySelectorAll(".brand-picker button").forEach((x) => {
    const on = x.dataset.brand === key;
    x.classList.toggle("active", on);
    x.setAttribute("aria-selected", on);
  });
}
document.querySelectorAll(".brand-picker button").forEach((b) => (b.onclick = () => showBrand(b.dataset.brand)));
// Clicking an industry card previews that brand.
document.querySelectorAll(".industry[data-brand]").forEach((el) => {
  el.style.cursor = "pointer";
  el.onclick = () => { clearInterval(auto); auto = null; showBrand(el.dataset.brand); document.getElementById("branded").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); };
});
// Rotate through brands until someone picks one.
let auto = reduceMotion ? null : setInterval(() => {
  const keys = Object.keys(BRANDS);
  const cur = keys.find((k) => document.querySelector(`.brand-picker [data-brand=${k}]`).classList.contains("active"));
  showBrand(keys[(keys.indexOf(cur) + 1) % keys.length]);
}, 4000);
document.querySelector(".brand-picker").addEventListener("click", () => { clearInterval(auto); auto = null; });
