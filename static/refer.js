// Customer referral page: business presets, parallax, reveal-on-scroll, dialogs.
"use strict";

// ---- Business presets --------------------------------------------------
// The HTML holds the dealership copy. A preset only lists what differs.
// Swap these for a real business (or load them from the API later).
const PRESETS = {
  auto: {
    title: "Lakeshore Pre-Owned · Refer a friend, get $300",
    share: "I bought my car at Lakeshore Pre-Owned and loved it. Use my link and you get $500 off:",
  },
  cafe: {
    title: "Corner 41 Cafe · Share the love, eat free",
    share: "Corner 41 Cafe is my favorite spot. Use my link for 20% off your first order plus a free pastry:",
    text: {
      name: "Corner 41 Cafe",
      logoMark: "41",
      heroPill: "Regulars only · a free meal for every friend",
      heroTitle: "Bring a friend. Your next meal's on us.",
      heroLead: "Share your link. When a friend makes their first visit or order, you eat free and they get 20% off plus a pastry.",
      trust1: "Rewards load to your phone",
      trust2: "Works in-store and online",
      trust3: "Takes 30 seconds",
      feedInitials: "PK",
      feedName: "Priya K. just earned a meal",
      feedSub: "Her roommate ordered brunch for two",
      feedAmount: "+1 free meal",
      feedFoot: "4 of 5 friends to Regulars Club",
      miniCard: "Your friend gets 20% off",
      step1: "Enter your name and phone. Your link is ready before your latte is.",
      step2: "Text it, post it, or have friends mention your name at the register.",
      step3: "Their first order unlocks a free meal for you, up to $15. They save 20%.",
      rewardsLead: "Free food for you, a warm welcome for them. Five friends gets you into the Regulars Club.",
      r1Big: "1 meal",
      r1What: "free, up to $15, for every friend",
      r1a: "Use it on anything on the menu",
      r1b: "No cap. Ten friends, ten meals",
      r1c: "Good for 90 days, dine-in or pickup",
      r2Who: "Refer 5 friends",
      r2Big: "30 days",
      r2What: "of free coffee in the Regulars Club",
      r2a: "One drink a day, any size",
      r2b: "Skip-the-line pickup",
      r2c: "Invites to menu tastings before launch",
      r3Big: "20% off",
      r3What: "their first order, plus a free pastry",
      r3a: "In-store or online ordering",
      r3b: "Pastry of the day, on the house",
      r3c: "They join the program too",
      storiesTitle: "The neighborhood's already eating free.",
      q1: "\"I sent my whole book club. I haven't paid for lunch in a month and they all have a new favorite spot.\"",
      q1n: "Alana W.", q1i: "AW", q1m: "Referred 6 · Regulars Club",
      q2: "\"Posted my link in the building group chat. Four free breakfasts later, I'm basically a shareholder.\"",
      q2n: "Tomás R.", q2i: "TR", q2m: "Referred 4 · earned 4 meals",
      q3: "\"My coworker got 20% off, I got a free sandwich. Easiest win of my week.\"",
      q3n: "Kendra B.", q3i: "KB", q3m: "Referred 1 · earned 1 meal",
      s1: "2,140", s1l: "free meals earned by guests",
      s2: "1,380", s2l: "new neighbors through the door",
      s3: "Instant", s3l: "rewards land on your phone",
      whyTitle: "You already rave about us. Now it tastes even better.",
      w1t: "Share a good thing", w1: "Your friends deserve better than a sad desk lunch. Point them to the good stuff.",
      w2t: "Eat free, often", w2: "Every friend who visits is a meal on us. No punch cards to lose.",
      w3t: "Insider perks", w3: "Regulars Club members taste new dishes first and skip the line.",
      w4t: "Keep the block lively", w4: "Every referral helps an independent cafe thrive on your street.",
      finalTitle: "Someone you know is hungry right now.",
      finalLead: "Send them your link. They save 20%, you eat free, and the coffee's always hot.",
      urgency: "Launch month bonus: refer 2 friends before Dec 31 and get a free cold brew too.",
      fine: "Reward issued after the referred guest completes a first in-store visit or online order of $10 or more. Referred guest must be new to Corner 41 Cafe. Free meal value up to $15, valid 90 days, not redeemable for cash. Regulars Club counts referrals in a rolling 12 months. Program can change or end at any time.",
      referLead: "Tell us who to welcome. We'll send them a 20% off code from you.",
      referAsk: "Anything we should know?",
      referHint: "e.g. loves oat milk, vegetarian",
      referDone: "We just sent your friend a welcome from you. You'll get a text when they visit.",
    },
  },
};

const params = new URLSearchParams(location.search);
const bizKey = PRESETS[params.get("biz")] ? params.get("biz") : "auto";
const biz = PRESETS[bizKey];
document.body.dataset.biz = bizKey;
document.title = biz.title;
const businessName = (biz.text && biz.text.name) || document.querySelector('[data-k="name"]').textContent;
const fineText = (biz.text && biz.text.fine) || document.querySelector('.footer [data-k="fine"]').textContent;
for (const el of document.querySelectorAll("[data-k]")) {
  const k = el.dataset.k;
  if (biz.text && biz.text[k] != null) el.textContent = biz.text[k];
  else if (k === "fine") el.textContent = fineText;
}
for (const el of document.querySelectorAll("[data-k-placeholder]")) {
  const v = biz.text && biz.text[el.dataset.kPlaceholder];
  if (v) el.placeholder = v;
}

// ---- Nav ---------------------------------------------------------------
const nav = document.getElementById("nav");
const hero = document.querySelector(".hero");
const onNav = () => nav.classList.toggle("scrolled", window.scrollY > hero.offsetHeight - 80);
onNav();
window.addEventListener("scroll", onNav, { passive: true });

// ---- Parallax ----------------------------------------------------------
// Each [data-speed] layer drifts by speed × its section's distance from the
// viewport center, so backgrounds trail the content and foreground leads.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const layers = [...document.querySelectorAll("[data-speed]")].filter((el) => el.offsetParent !== null || el.closest(".scene") === null);
let ticking = false;
function parallax() {
  ticking = false;
  const vh = window.innerHeight;
  for (const el of layers) {
    const section = el.closest("section");
    const rect = section.getBoundingClientRect();
    if (rect.bottom < -100 || rect.top > vh + 100) continue;
    // Hero layers are measured from the top so they rest in place on load.
    const base = section === hero ? -rect.top : rect.top + rect.height / 2 - vh / 2;
    const sign = section === hero ? 1 : -1;
    el.style.transform = `translate3d(0, ${(sign * base * Number(el.dataset.speed)).toFixed(1)}px, 0)`;
  }
}
if (!reduceMotion) {
  parallax();
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });
  window.addEventListener("resize", parallax);
}

// ---- Reveal on scroll --------------------------------------------------
const reveals = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  reveals.forEach((el) => el.classList.add("in"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  reveals.forEach((el) => io.observe(el));
}

// ---- Dialogs -----------------------------------------------------------
const dialogs = { link: "dlg-link", refer: "dlg-refer", rules: "dlg-rules" };
function openDialog(name) {
  const dlg = document.getElementById(dialogs[name]);
  const form = dlg.querySelector("form");
  if (form.querySelector(".step-a")) {
    form.reset();
    form.querySelector(".step-a").hidden = false;
    form.querySelector(".step-b").hidden = true;
  }
  dlg.showModal();
  const first = dlg.querySelector("input:not([readonly])");
  if (first) first.focus();
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-open]");
  if (!t) return;
  e.preventDefault();
  openDialog(t.dataset.open);
});
for (const dlg of document.querySelectorAll(".modal")) {
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // click backdrop
}

// Referral link: built in the browser for this sample. A real deployment
// would POST to the API and get back the customer's saved code.
function makeCode(name) {
  const first = (name.trim().split(/\s+/)[0] || "friend").toLowerCase().replace(/[^a-z]/g, "").slice(0, 10) || "friend";
  const n = crypto.getRandomValues(new Uint32Array(1))[0].toString(36).slice(0, 4);
  return `${first}-${n}`;
}
const linkForm = document.getElementById("form-link");
linkForm.addEventListener("submit", (e) => {
  if (e.submitter && e.submitter.value === "cancel") return;
  e.preventDefault();
  const name = linkForm.elements.name.value;
  const url = `${location.origin}/refer?${bizKey === "auto" ? "" : "biz=" + bizKey + "&"}ref=${makeCode(name)}`;
  const msg = `${biz.share} ${url}`;
  document.getElementById("link-first").textContent = name.trim().split(/\s+/)[0];
  document.getElementById("link-out").value = url;
  document.getElementById("share-sms").href = `sms:?&body=${encodeURIComponent(msg)}`;
  document.getElementById("share-email").href = `mailto:?subject=${encodeURIComponent("You'll like " + businessName)}&body=${encodeURIComponent(msg)}`;
  document.getElementById("share-fb").href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const nativeBtn = document.getElementById("share-native");
  nativeBtn.hidden = !navigator.share;
  nativeBtn.onclick = () => navigator.share({ title: businessName, text: biz.share, url }).catch(() => {});
  linkForm.querySelector(".step-a").hidden = true;
  linkForm.querySelector(".step-b").hidden = false;
});
document.getElementById("link-copy").addEventListener("click", async (e) => {
  const input = document.getElementById("link-out");
  try { await navigator.clipboard.writeText(input.value); } catch { input.select(); document.execCommand("copy"); }
  e.target.textContent = "Copied!";
  setTimeout(() => (e.target.textContent = "Copy"), 1600);
});

const referForm = document.getElementById("form-refer");
referForm.addEventListener("submit", (e) => {
  if (e.submitter && e.submitter.value === "cancel") return;
  e.preventDefault();
  referForm.querySelector(".step-a").hidden = true;
  referForm.querySelector(".step-b").hidden = false;
});
