/* ===== CONFIG (edit offer/contact here) ===== */
var CONFIG = {
  coachName: "Dahlia",
  snapchat: "pricilladegrant",
  snapchatUrl: "https://www.snapchat.com/add/pricilladegrant",
  offerHours: 8,
  offerLabel: "A special welcome offer for new clients — ask Dahlia for today's details."
};

(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("year").textContent = new Date().getFullYear();

  /* marquee content (duplicated for seamless loop) */
  var words = ["Strength","Confidence","Routine","Movement","Your pace","Your strong"];
  var half = words.map(function(w){ return "<span>"+w+"<i>✦</i></span>"; }).join("");
  document.getElementById("mq").innerHTML = half + half;

  /* nav state + hero parallax */
  var nav = document.getElementById("nav"), heroImg = document.getElementById("heroImg");
  function onScroll(){
    nav.classList.toggle("scrolled", window.scrollY > window.innerHeight * 0.72);
    if(!reduced && window.scrollY < window.innerHeight){
      heroImg.style.transform = "translateY(" + (window.scrollY * -0.06) + "px)";
    }
  }
  window.addEventListener("scroll", onScroll, {passive:true}); onScroll();

  /* mobile menu */
  var burger = document.getElementById("burger"), menu = document.getElementById("menu");
  function setMenu(open){
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
    if(open) nav.classList.remove("scrolled");
  }
  burger.addEventListener("click", function(){ setMenu(!menu.classList.contains("open")); });
  menu.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", function(){ setMenu(false); }); });

  /* scroll reveal */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  }, {threshold:.14, rootMargin:"0px 0px -6% 0px"});
  document.querySelectorAll(".rv:not(.in)").forEach(function(el){ io.observe(el); });

  /* accordions (method steps + FAQ) */
  function accordion(rootSel, itemSel, single){
    var items = document.querySelectorAll(rootSel + " " + itemSel);
    function setBody(item, open){
      var body = item.querySelector(".step-body, .faq-body");
      item.classList.toggle("open", open);
      item.querySelector("button").setAttribute("aria-expanded", open);
      body.style.maxHeight = open ? body.scrollHeight + "px" : "0px";
    }
    items.forEach(function(item){
      if(item.classList.contains("open")) setBody(item, true);
      item.querySelector("button").addEventListener("click", function(){
        var willOpen = !item.classList.contains("open");
        if(single) items.forEach(function(i){ if(i !== item) setBody(i, false); });
        setBody(item, willOpen);
      });
    });
    window.addEventListener("resize", function(){
      items.forEach(function(i){ if(i.classList.contains("open")) setBody(i, true); });
    });
  }
  accordion("#steps", ".step", true);
  accordion("#faqList", ".faq-item", true);

  /* stories paths */
  var paths = [
    {t:'Starting <span class="serif-i">out</span>',
     p:"New to training, or the gym has never quite felt like your place. We begin with the fundamentals, build confidence in every movement, and let momentum do the rest — no experience needed, no judgement, ever."},
    {t:'Coming <span class="serif-i">back</span>',
     p:"Life got busy and the routine slipped — it happens to everyone. We rebuild steadily from where you are now, not where you left off, so progress feels encouraging instead of punishing."},
    {t:'Levelling <span class="serif-i">up</span>',
     p:"Already training but plateaued, or chasing a specific goal. Considered programming, honest feedback and small refinements that compound into strength you can measure."}
  ];
  var panel = document.getElementById("pathPanel"),
      pTitle = document.getElementById("pathTitle"),
      pText = document.getElementById("pathText");
  function showPath(i){
    pTitle.innerHTML = paths[i].t; pText.textContent = paths[i].p;
    panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
    document.querySelectorAll(".path-btn").forEach(function(b, j){
      b.classList.toggle("active", i === j);
      b.setAttribute("aria-selected", i === j);
    });
  }
  document.querySelectorAll(".path-btn").forEach(function(b){
    b.addEventListener("click", function(){ showPath(+b.dataset.path); });
  });
  showPath(0);

  /* ---------- MOTI ---------- */
  var goals = [
    {t:"Build strength", s:"Feel capable, in and out of the gym"},
    {t:"Move with more confidence", s:"Trust your body in everyday movement"},
    {t:"Find a steadier routine", s:"Training that fits your real life"},
    {t:"Improve everyday movement", s:"Energy, posture and ease, day to day"},
    {t:"Explore personal coaching", s:"Not sure yet — and that is fine"}
  ];
  var overlay = document.getElementById("overlay"),
      optsBox = document.getElementById("opts"),
      toStep2 = document.getElementById("toStep2"),
      speech = document.getElementById("motiSpeech"),
      selected = null, lastFocus = null;

  goals.forEach(function(g){
    var b = document.createElement("button");
    b.className = "opt"; b.setAttribute("role","radio"); b.setAttribute("aria-checked","false");
    b.innerHTML = '<span class="radio"></span><span>' + g.t + "<small>" + g.s + "</small></span>";
    b.addEventListener("click", function(){ selectGoal(g.t); });
    b.dataset.goal = g.t;
    optsBox.appendChild(b);
  });
  function selectGoal(t){
    selected = t;
    optsBox.querySelectorAll(".opt").forEach(function(o){
      var on = o.dataset.goal === t;
      o.classList.toggle("sel", on); o.setAttribute("aria-checked", on);
    });
    toStep2.disabled = false;
    speech.innerHTML = "<b>“" + t + "”</b> — a great place to start. " +
      "Add anything else you would like the coach to know, or skip straight ahead.";
  }
  function showStep(n){
    [1,2,3].forEach(function(i){
      document.getElementById("motiStep"+i).classList.toggle("hidden", i !== n);
    });
    if(n === 2) speech.innerHTML = "Almost there. A line or two helps the coach " +
      "understand your world — but <b>only if you feel like it</b>.";
    if(n === 3) speech.innerHTML = "That is your starting point, ready to send. " +
      "<b>Stronger starts here</b> — whenever you are ready.";
  }
  function openMoti(goal){
    lastFocus = document.activeElement;
    if(goal) selectGoal(goal);
    showStep(1);
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
    document.getElementById("modalClose").focus();
  }
  function closeMoti(){
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
    if(lastFocus) lastFocus.focus();
  }
  document.querySelectorAll("[data-open-moti]").forEach(function(el){
    el.addEventListener("click", function(e){
      e.preventDefault(); setMenu(false); openMoti(el.dataset.goal || null);
    });
  });
  document.getElementById("modalClose").addEventListener("click", closeMoti);
  overlay.addEventListener("click", function(e){ if(e.target === overlay) closeMoti(); });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape"){ closeMoti(); setMenu(false); }
  });
  toStep2.addEventListener("click", function(){ showStep(2); });
  document.getElementById("backStep1").addEventListener("click", function(){ showStep(1); });
  document.getElementById("toStep3").addEventListener("click", function(){
    var note = document.getElementById("motiNote").value.trim();
    function q(id){ return document.getElementById(id).value.trim(); }
    var answers = [];
    if(q("qExperience")) answers.push("Experience: " + q("qExperience"));
    if(q("qDays")) answers.push("Training days: " + q("qDays") + " per week");
    if(q("qEquipment")) answers.push("Equipment: " + q("qEquipment"));
    if(q("qTimeline")) answers.push("Timeline: " + q("qTimeline"));
    if(q("qLimitations")) answers.push("Limitations: " + q("qLimitations"));
    if(q("qName")) answers.push("Name: " + q("qName"));
    if(q("qContact")) answers.push("Preferred contact: " + q("qContact"));
    var offerLeft = window.__offerLeft && window.__offerLeft();
    var msg = "Hi Dahlia! I would like to make more room for: " + selected.toLowerCase() + "." +
      (answers.length ? "\n" + answers.join("\n") : "") +
      (note ? "\n" + note : "") +
      (offerLeft ? "\nI saw the welcome offer (ends in " + offerLeft + ") and would love today's details." : "") +
      "\nI would love to talk about whether coaching together is the right fit.";
    document.getElementById("summaryText").innerHTML =
      "Hi Dahlia! I would like to make more room for <span class=\"serif-i\">" +
      selected.toLowerCase() + "</span>." +
      (answers.length ? "<br/>" + answers.join("<br/>").replace(/</g,"&lt;") : "") +
      (note ? "<br/>" + note.replace(/</g,"&lt;") : "") +
      (offerLeft ? "<br/>Welcome offer ends in " + offerLeft + "." : "");
    document.getElementById("copyBtn").dataset.msg = msg;
    showStep(3);
  });
  document.getElementById("restartBtn").addEventListener("click", function(){
    selected = null; toStep2.disabled = true;
    document.getElementById("motiNote").value = ""; ["qExperience","qDays","qEquipment","qTimeline","qLimitations","qName","qContact"].forEach(function(id){ document.getElementById(id).value=""; });
    optsBox.querySelectorAll(".opt").forEach(function(o){
      o.classList.remove("sel"); o.setAttribute("aria-checked","false");
    });
    speech.innerHTML = "Hi, I&rsquo;m <b>MOTI</b> — I help you find the words " +
      "for your first message to the coach. It takes less than a minute.";
    showStep(1);
  });
  document.getElementById("copyBtn").addEventListener("click", function(){
    var btn = this, msg = btn.dataset.msg || "";
    function done(){ btn.textContent = "Copied ✓"; setTimeout(function(){ btn.textContent = "Copy my message"; }, 2200); }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(msg).then(done).catch(function(){ fallback(); });
    } else fallback();
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = msg; document.body.appendChild(ta); ta.select();
      try{ document.execCommand("copy"); done(); }catch(e){}
      ta.remove();
    }
  });

  /* ---------- theme toggle ---------- */
  var themeBtn = document.getElementById("themeToggle");
  function paintTheme(){
    var dark = document.documentElement.dataset.theme === "dark";
    themeBtn.setAttribute("aria-pressed", dark);
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  themeBtn.addEventListener("click", function(){
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try{ localStorage.setItem("coach_theme", next); }catch(e){}
    paintTheme();
  });
  paintTheme();

  /* ---------- 8-hour welcome offer ---------- */
  var offerEl = document.getElementById("offer"), offerClock = document.getElementById("offerClock");
  document.getElementById("offerText").textContent = CONFIG.offerLabel;
  var deadline = null;
  try{
    deadline = +localStorage.getItem("coach_offer_deadline") || null;
    if(!deadline){ deadline = Date.now() + CONFIG.offerHours*3600*1000; localStorage.setItem("coach_offer_deadline", deadline); }
    if(localStorage.getItem("coach_offer_dismissed") === "1") offerEl.classList.add("hidden");
  }catch(e){ deadline = Date.now() + CONFIG.offerHours*3600*1000; }
  function pad(n){ return (n<10?"0":"")+n; }
  function tickOffer(){
    var left = deadline - Date.now();
    if(left <= 0){ offerClock.textContent = "00:00:00"; document.getElementById("offerText").textContent = "This welcome offer window has ended — message Dahlia on Snapchat and ask about current offers."; return; }
    var h = Math.floor(left/3600000), m = Math.floor(left%3600000/60000), sec = Math.floor(left%60000/1000);
    offerClock.textContent = pad(h)+":"+pad(m)+":"+pad(sec);
    setTimeout(tickOffer, 1000);
  }
  tickOffer();
  document.getElementById("offerDismiss").addEventListener("click", function(){
    offerEl.classList.add("hidden");
    try{ localStorage.setItem("coach_offer_dismissed","1"); }catch(e){}
  });
  window.__offerLeft = function(){
    var left = deadline - Date.now();
    if(left <= 0) return null;
    return pad(Math.floor(left/3600000))+":"+pad(Math.floor(left%3600000/60000))+":"+pad(Math.floor(left%60000/1000));
  };

  /* ---------- MOTI free-text chat (Gemini via /api/chat, graceful fallback) ---------- */
  var chatForm = document.getElementById("chatForm"), chatInput = document.getElementById("chatInput"),
      chatLog = document.getElementById("chatLog"), chatHistory = [];
  function esc(t){ return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function bubble(text, who){
    var d = document.createElement("div"); d.className = "bubble " + who; d.textContent = text;
    chatLog.appendChild(d); return d;
  }
  chatForm.addEventListener("submit", function(e){
    e.preventDefault();
    var text = chatInput.value.trim(); if(!text) return;
    chatInput.value = ""; bubble(text, "user");
    chatHistory.push({role:"user", content:text});
    var typing = bubble("MOTI is typing…", "bot");
    fetch("/api/chat", {method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({messages: chatHistory.slice(-12)})})
      .then(function(r){ return r.json().then(function(d){ return {ok:r.ok, d:d}; }); })
      .then(function(res){
        typing.remove();
        if(res.ok && res.d && res.d.reply){
          bubble(res.d.reply, "bot");
          chatHistory.push({role:"assistant", content:res.d.reply});
        } else {
          bubble("Live chat isn't switched on just yet — but the guided steps work beautifully. Pick a goal above and I'll prepare your first message to Dahlia.", "bot");
        }
      })
      .catch(function(){
        typing.remove();
        bubble("Live chat isn't switched on just yet — but the guided steps work beautifully. Pick a goal above and I'll prepare your first message to Dahlia.", "bot");
      });
  });

  /* ---------- Snapchat send ---------- */
  document.getElementById("snapBtn").addEventListener("click", function(){
    var btn = this, msg = document.getElementById("copyBtn").dataset.msg || "";
    function open(){ window.open(CONFIG.snapchatUrl, "_blank", "noopener"); }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(msg).then(function(){
        btn.textContent = "Copied — paste it in Snapchat ✓"; open();
        setTimeout(function(){ btn.innerHTML = "Copy &amp; open Snapchat"; }, 3000);
      }).catch(open);
    } else open();
  });

})();
