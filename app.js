/* ============================================================
   THE / COACH — edit everything important right here.
   ============================================================ */
const CONFIG = {
  coachName: "Dahlia",
  // Contact details (leave empty or as placeholder until Dahlia confirms them)
  whatsappNumber: "000000",        // placeholder — replace with real number, digits only, incl. country code
  instagramUrl: "",                // e.g. "https://instagram.com/username"
  email: "",                       // e.g. "hello@example.com"
  // 24-hour welcome offer
  offerHours: 24,
  discountLabel: "24-hour welcome offer",
  offerText: "A special welcome offer for new clients — ask Dahlia for today's details.",
  offerExpiredText: "The welcome offer window has ended — message Dahlia and ask what's available now.",
  // Live AI chat endpoint (Cloudflare Pages Function). On static hosting
  // without the function, MOTI falls back to the guided questionnaire.
  chatEndpoint: "/api/chat"
};

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
const isPlaceholderNumber = n => !n || /^0+$/.test(String(n).replace(/\D/g, "")) || String(n).replace(/\D/g, "").length < 7;

/* ---------- Theme ---------- */
const themeToggle = $("#themeToggle");
function syncThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}
themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  store.set("coach_theme", next);
  syncThemeButton();
});
syncThemeButton();

/* ---------- Mobile menu ---------- */
const burger = $("#navBurger"), mobileMenu = $("#mobileMenu");
burger.addEventListener("click", () => {
  const open = mobileMenu.hidden;
  mobileMenu.hidden = !open;
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
$$("a", mobileMenu).forEach(a => a.addEventListener("click", () => {
  mobileMenu.hidden = true; burger.setAttribute("aria-expanded", "false");
}));

/* ---------- 24-hour welcome offer ---------- */
(function offer() {
  const KEY = "coach_offer_deadline";
  let deadline = Number(store.get(KEY));
  if (!deadline || Number.isNaN(deadline)) {
    deadline = Date.now() + CONFIG.offerHours * 60 * 60 * 1000;
    store.set(KEY, String(deadline));
  }
  const banner = $("#offerBanner"), hero = $("#heroOffer");
  const counts = [$("#offerCountdown"), $("#heroCountdown")];
  if (store.get("coach_offer_dismissed") !== "1") banner.hidden = false;
  hero.hidden = false;
  $("#offerBannerText").textContent = CONFIG.discountLabel + " for new clients";
  $("#heroOfferNote").textContent = CONFIG.offerText;
  $("#offerClose").addEventListener("click", () => {
    banner.hidden = true; store.set("coach_offer_dismissed", "1");
  });
  const pad = n => String(n).padStart(2, "0");
  function tick() {
    const left = deadline - Date.now();
    if (left <= 0) {
      counts.forEach(el => el.textContent = "00:00:00");
      $("#offerBannerText").textContent = CONFIG.offerExpiredText;
      $("#heroOfferNote").textContent = CONFIG.offerExpiredText;
      $(".hero-offer-badge").textContent = "Welcome offer";
      clearInterval(timer);
      return;
    }
    const s = Math.floor(left / 1000);
    const text = pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s % 3600 / 60)) + ":" + pad(s % 60);
    counts.forEach(el => el.textContent = text);
  }
  tick();
  const timer = setInterval(tick, 1000);
})();

/* ---------- Contact details from CONFIG ---------- */
(function contact() {
  const wa = $("#contactWhatsapp"), waPending = $("#contactWhatsappPending");
  if (isPlaceholderNumber(CONFIG.whatsappNumber)) {
    waPending.textContent = CONFIG.whatsappNumber || "Details coming soon";
  } else {
    wa.href = "https://wa.me/" + CONFIG.whatsappNumber.replace(/\D/g, "");
    wa.textContent = "+" + CONFIG.whatsappNumber.replace(/\D/g, "");
    wa.hidden = false; waPending.hidden = true;
  }
  if (CONFIG.instagramUrl) {
    const ig = $("#contactInstagram");
    ig.href = CONFIG.instagramUrl; ig.hidden = false; $("#contactInstagramPending").hidden = true;
  }
  if (CONFIG.email) {
    const em = $("#contactEmail");
    em.href = "mailto:" + CONFIG.email; em.textContent = CONFIG.email;
    em.hidden = false; $("#contactEmailPending").hidden = true;
  }
})();

/* ---------- Accordions (Method + FAQ) ---------- */
$$(".accordion").forEach(acc => {
  $$(".acc-btn", acc).forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".acc-item");
      const wasOpen = item.classList.contains("is-open");
      $$(".acc-item", acc).forEach(i => {
        i.classList.remove("is-open");
        $(".acc-btn", i).setAttribute("aria-expanded", "false");
        $(".acc-panel", i).hidden = true;
      });
      if (!wasOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        $(".acc-panel", item).hidden = false;
      }
    });
  });
});

/* ---------- Stories tabs ---------- */
(function tabs() {
  const tabEls = $$('[role="tab"]');
  function select(tab, focus) {
    tabEls.forEach(t => {
      const active = t === tab;
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !active;
    });
    if (focus) tab.focus();
  }
  tabEls.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab, false));
    tab.addEventListener("keydown", e => {
      let next = null;
      if (e.key === "ArrowRight") next = tabEls[(i + 1) % tabEls.length];
      if (e.key === "ArrowLeft") next = tabEls[(i - 1 + tabEls.length) % tabEls.length];
      if (e.key === "Home") next = tabEls[0];
      if (e.key === "End") next = tabEls[tabEls.length - 1];
      if (next) { e.preventDefault(); select(next, true); }
    });
  });
})();

/* ---------- Reveal on scroll ---------- */
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => io.observe(el));
} else {
  $$(".reveal").forEach(el => el.classList.add("in"));
}

$("#year").textContent = new Date().getFullYear();

/* ============================================================
   MOTI — guided questionnaire + optional live AI chat
   ============================================================ */
const STEPS = [
  { id: "goal", q: "What would you like more room for?", hint: "Pick the one that feels closest — there is no wrong answer.",
    options: ["Build strength", "Lose weight / feel leaner", "Get consistent with training", "More energy & confidence", "Return after a break", "Prepare for a specific goal"] },
  { id: "experience", q: "How would you describe your experience?", hint: "This helps Dahlia pitch your first sessions at the right level.",
    options: ["Complete beginner", "Some experience, on and off", "Training regularly already", "Experienced — want to level up"] },
  { id: "days", q: "How many days a week can you train?", hint: "Be honest rather than optimistic — a plan you can keep beats a perfect one you can't.",
    options: ["2 days", "3 days", "4 days", "5+ days", "Not sure yet"] },
  { id: "equipment", q: "What equipment can you use?", hint: "Your plan is built around what you actually have access to.",
    options: ["Full gym", "Dumbbells / bands at home", "Bodyweight only", "A mix of gym and home"] },
  { id: "timeline", q: "When would you like to start?", hint: "No pressure — this just helps Dahlia plan her schedule.",
    options: ["As soon as possible", "Within the next few weeks", "Just exploring for now"] },
  { id: "limitations", q: "Anything Dahlia should know?", hint: "Injuries, limitations, or things that held you back before. Optional.",
    options: ["Nothing to mention", "Prefer not to say"], text: "Or write a sentence or two (optional)…" },
  { id: "contact", q: "Almost done — who is this from?", hint: "Optional, but a name makes the first message feel human.",
    fields: [
      { id: "name", label: "Your name (optional)", placeholder: "e.g. Sara" },
      { id: "preferredContact", label: "Preferred contact (optional)", placeholder: "e.g. WhatsApp, Instagram, email…" }
    ] }
];

const dialog = $("#motiDialog"), body = $("#motiBody");
const backBtn = $("#motiBack"), nextBtn = $("#motiNext");
const progressBar = $("#motiProgressBar"), stepLabel = $("#motiStepLabel");
let step = 0, answers = {}, chatHistory = [], mode = "quiz";
let lastFocus = null;

function openMoti(presetGoal) {
  lastFocus = document.activeElement;
  if (presetGoal) answers.programme = presetGoal;
  mode = "quiz"; step = 0;
  renderStep();
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}
function closeMoti() {
  if (dialog.open) dialog.close();
  if (lastFocus) lastFocus.focus();
}
$("#motiFab").addEventListener("click", () => openMoti());
$$("[data-open-moti]").forEach(b => b.addEventListener("click", () => openMoti(b.dataset.goal)));
$("#motiClose").addEventListener("click", closeMoti);
dialog.addEventListener("click", e => { if (e.target === dialog) closeMoti(); });

function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

function renderStep() {
  nextBtn.onclick = null;
  backBtn.textContent = "Back";
  const total = STEPS.length;
  if (step >= total) return renderSummary();
  const s = STEPS[step];
  progressBar.style.width = ((step) / total * 100) + "%";
  stepLabel.textContent = "Step " + (step + 1) + " of " + total;
  backBtn.disabled = step === 0;
  nextBtn.innerHTML = step === total - 1 ? "See my summary &rarr;" : "Continue &rarr;";
  let html = '<p class="moti-question">' + esc(s.q) + '</p><p class="moti-hint">' + esc(s.hint) + "</p>";
  if (s.options) {
    html += '<div class="moti-options" role="group" aria-label="' + esc(s.q) + '">';
    s.options.forEach(opt => {
      const pressed = answers[s.id] === opt;
      html += '<button type="button" class="moti-option" data-value="' + esc(opt) + '" aria-pressed="' + pressed + '">' +
        esc(opt) + '<span class="opt-check" aria-hidden="true">&#10003;</span></button>';
    });
    html += "</div>";
  }
  if (s.text) {
    html += '<textarea class="moti-textarea" id="motiText" maxlength="500" placeholder="' + esc(s.text) + '">' +
      esc(answers[s.id + "Text"] || "") + "</textarea>";
  }
  if (s.fields) {
    s.fields.forEach(f => {
      html += '<label class="visually-hidden" for="field-' + f.id + '">' + esc(f.label) + "</label>" +
        '<input class="moti-input" id="field-' + f.id + '" data-field="' + f.id + '" maxlength="120" placeholder="' +
        esc(f.placeholder) + '" value="' + esc(answers[f.id] || "") + '">';
    });
  }
  body.innerHTML = html;
  $$(".moti-option", body).forEach(btn => btn.addEventListener("click", () => {
    answers[s.id] = btn.dataset.value;
    $$(".moti-option", body).forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    setTimeout(() => { if (step < STEPS.length) { step++; renderStep(); } }, 220);
  }));
  const first = $(".moti-option, .moti-input", body);
  if (first) first.focus({ preventScroll: true });
}

function collectStep() {
  const s = STEPS[step];
  if (!s) return;
  const ta = $("#motiText", body);
  if (ta) answers[s.id + "Text"] = ta.value.trim();
  $$("[data-field]", body).forEach(inp => answers[inp.dataset.field] = inp.value.trim());
}
nextBtn.addEventListener("click", () => {
  if (mode !== "quiz") { mode = "quiz"; step = 0; renderStep(); return; }
  collectStep();
  if (step < STEPS.length) { step++; renderStep(); }
});
backBtn.addEventListener("click", () => {
  if (mode !== "quiz") { mode = "quiz"; renderStep(); return; }
  collectStep();
  if (step > 0) { step--; renderStep(); }
});

function buildMessage() {
  const lines = ["Hi " + CONFIG.coachName + ", I'd like to talk about online coaching with THE / COACH."];
  if (answers.programme) lines.push("I'm interested in: " + answers.programme + ".");
  if (answers.goal) lines.push("My main goal: " + answers.goal + ".");
  if (answers.experience) lines.push("Experience: " + answers.experience + ".");
  if (answers.days) lines.push("I can train: " + answers.days + " per week.");
  if (answers.equipment) lines.push("Equipment: " + answers.equipment + ".");
  if (answers.timeline) lines.push("I'd like to start: " + answers.timeline + ".");
  const lim = answers.limitationsText || (answers.limitations && answers.limitations !== "Nothing to mention" ? answers.limitations : "");
  if (lim) lines.push("Good to know: " + lim);
  lines.push("I saw the 24-hour welcome offer on your website — could you share today's details?");
  if (answers.name) lines.push("— " + answers.name);
  if (answers.preferredContact) lines.push("(Best way to reach me: " + answers.preferredContact + ")");
  return lines.join("\n");
}

function renderSummary() {
  progressBar.style.width = "100%";
  stepLabel.textContent = "Your starting point";
  backBtn.disabled = false;
  nextBtn.innerHTML = "Start again";
  const rows = [
    ["Programme", answers.programme], ["Goal", answers.goal], ["Experience", answers.experience],
    ["Training days", answers.days], ["Equipment", answers.equipment], ["Start", answers.timeline],
    ["Name", answers.name]
  ].filter(r => r[1]);
  const msg = buildMessage();
  body.innerHTML =
    '<p class="moti-question">Ready when you are.</p>' +
    '<p class="moti-hint">Here is your first message to ' + esc(CONFIG.coachName) + ' — everything she needs, nothing she doesn&rsquo;t.</p>' +
    '<div class="moti-summary"><h3>Your answers</h3><ul>' +
    rows.map(r => "<li><span>" + esc(r[0]) + "</span><strong>" + esc(r[1]) + "</strong></li>").join("") +
    '</ul><div class="moti-message" id="motiMessage">' + esc(msg) + "</div>" +
    '<div class="moti-actions">' +
    '<button class="btn btn-primary btn-small" type="button" id="motiCopy">Copy my message</button>' +
    '<button class="btn btn-ghost btn-small" type="button" id="motiSend">Send to ' + esc(CONFIG.coachName) + "</button></div>" +
    '<p class="moti-note" id="motiNote" aria-live="polite"></p></div>';
  $("#motiCopy").addEventListener("click", async () => {
    const ok = await copyText(msg);
    $("#motiNote").textContent = ok ? "Copied — paste it into WhatsApp, Instagram or email." : "Copy failed — select the message text and copy it manually.";
  });
  $("#motiSend").addEventListener("click", async () => {
    if (!isPlaceholderNumber(CONFIG.whatsappNumber)) {
      window.open("https://wa.me/" + CONFIG.whatsappNumber.replace(/\D/g, "") + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    } else {
      const ok = await copyText(msg);
      $("#motiNote").textContent = ok
        ? "Dahlia's WhatsApp number isn't published yet (" + CONFIG.whatsappNumber + " is a placeholder), so I copied your message — it's ready to paste the moment her details go live."
        : "Dahlia's contact details aren't published yet — copy the message above so it's ready to send.";
    }
  });
  nextBtn.onclick = () => { answers = {}; step = 0; nextBtn.onclick = null; renderStep(); };
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) {}
    ta.remove(); return ok;
  }
}

/* ---------- Free-text chat (Gemini via /api/chat, graceful fallback) ---------- */
$("#motiChatForm").addEventListener("submit", async e => {
  e.preventDefault();
  const input = $("#motiChatInput");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  if (mode !== "chat") {
    mode = "chat";
    stepLabel.textContent = "Chat with MOTI";
    progressBar.style.width = "100%";
    backBtn.disabled = false; backBtn.textContent = "Guided steps";
    nextBtn.innerHTML = "Guided steps &rarr;";
    body.innerHTML = '<div class="moti-bubble bot">Ask me anything about coaching with ' + esc(CONFIG.coachName) +
      ' — or use the guided steps and I&rsquo;ll prepare your first message for you.</div><div id="motiChatLog" aria-live="polite"></div>';
  }
  const log = $("#motiChatLog");
  log.insertAdjacentHTML("beforeend", '<div class="moti-bubble user">' + esc(text) + "</div>");
  const typing = document.createElement("div");
  typing.className = "moti-bubble bot moti-typing";
  typing.innerHTML = "<i></i><i></i><i></i>";
  log.appendChild(typing);
  log.scrollIntoView({ block: "end" });
  chatHistory.push({ role: "user", content: text });
  try {
    const res = await fetch(CONFIG.chatEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: chatHistory.slice(-12) })
    });
    if (!res.ok) throw new Error("chat unavailable");
    const data = await res.json();
    if (!data.reply) throw new Error("empty reply");
    chatHistory.push({ role: "assistant", content: data.reply });
    typing.outerHTML = '<div class="moti-bubble bot">' + esc(data.reply) + "</div>";
  } catch (err) {
    chatHistory.pop();
    typing.outerHTML = '<div class="moti-bubble bot">Live chat isn&rsquo;t switched on just yet — but the guided steps work beautifully. ' +
      'Answer a few quick questions and I&rsquo;ll prepare your first message to ' + esc(CONFIG.coachName) + '.</div>' +
      '<div class="moti-actions"><button class="btn btn-primary btn-small" type="button" id="motiToQuiz">Start guided steps</button></div>';
    const btn = $("#motiToQuiz");
    if (btn) btn.addEventListener("click", () => { mode = "quiz"; step = 0; backBtn.textContent = "Back"; renderStep(); });
  }
});
