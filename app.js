/* ===== CONFIG — edit site/config.js only (loaded before this file) ===== */
var CONFIG = Object.assign({
  coachName: "Dahlia",
  whatsappNumber: "",
  snapchatUsername: "pricilladegrant",
  offerHours: 8,
  discountLabel: "",
  leadEmail: ""
}, (typeof window !== "undefined" && window.COACH_CONFIG) || {});
CONFIG.snapchat = String(CONFIG.snapchatUsername || "pricilladegrant").replace(/^@/, "");
CONFIG.snapchatUrl = "https://www.snapchat.com/add/" + CONFIG.snapchat;
CONFIG.offerLabel = CONFIG.discountLabel || "";
CONFIG.whatsappDigits = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");

/* ===== I18N (en default; es/fr/pt) ===== */
var I18N = {
 "en": {
  "docTitle": "THE / COACH — Personal Training",
  "metaDesc": "Coaching that meets you where you are, then helps you move toward the strongest version of yourself.",
  "brandTag": "PERSONAL TRAINING",
  "brandAria": "THE COACH — home",
  "primaryAria": "Primary",
  "menuAria": "Menu",
  "navAbout": "About",
  "navTraining": "Training",
  "navMethod": "Method",
  "navStories": "Stories",
  "navContact": "Contact",
  "letsTalk": "Let’s talk",
  "themeDark": "Switch to dark mode",
  "themeLight": "Switch to light mode",
  "langAria": "Language",
  "menuOpen": "Open menu",
  "menuClose": "Close menu",
  "heroEyebrow": "Personal training · One-on-one & online",
  "heroTitle": "Stronger<span class='l2'>starts here<span class='dot'>.</span></span>",
  "heroSub": "Coaching that meets you where you are, then helps you move toward the strongest version of yourself.",
  "startJourney": "Start your journey <span class='arr'>→</span>",
  "seeHow": "See how it works",
  "meta1t": "One-on-one",
  "meta1s": "Every session shaped<br/>around you",
  "meta2t": "Strength",
  "meta2s": "Progress you can<br/>feel and measure",
  "meta3t": "Online",
  "meta3s": "Coaching that fits<br/>your life, anywhere",
  "heroBadgeT": "Your pace. Your strong.",
  "heroBadgeS": "No two paths look the same.",
  "mq1": "Strength",
  "mq2": "Confidence",
  "mq3": "Routine",
  "mq4": "Movement",
  "mq5": "Your pace",
  "mq6": "Your strong",
  "altHero": "Coach standing in the gym holding a stopwatch, ready for a session",
  "altAbout": "Close-up portrait of the coach smiling warmly in the gym",
  "altCard1": "Coach having a one-on-one consultation session with a client in the gym",
  "altCard2": "Athlete performing a kettlebell deadlift in a moody gym",
  "altCard3": "Client following an online coaching session on a laptop at home",
  "altMethod": "Athlete training with battle ropes in a dark gym",
  "altStories": "Coach discussing training goals with a client during a session",
  "spinText": "Your goals · Your pace · Your strong · ",
  "aboutEyebrow": "About the coach",
  "aboutH": "Strength looks<br/>different on <span class='serif-i'>everyone.</span>",
  "aboutP1": "Whatever brings you here — a goal you have carried for years, a routine that slipped, or simply the feeling that it is time — the work starts with <b>where you actually are</b>, not where a programme assumes you should be.",
  "aboutP2": "Your experience, your schedule and your life all shape the plan. Training is built to fit around them, then adjusted as you grow stronger, steadier and more confident in how you move.",
  "prin1t": "Meet you where you are",
  "prin1s": "Starting point first",
  "prin2t": "Build at your pace",
  "prin2s": "Progress, not pressure",
  "prin3t": "Define strong your way",
  "prin3s": "Your goal, your terms",
  "aboutSign": "“Your goals, your pace.<br/>Your own definition of <em>strong.</em>”",
  "trainH": "Considered coaching.<br/><span class='serif-i'>Made personal.</span>",
  "trainIntro": "Three ways to work together — each one shaped around your goals, your experience and the life your training has to fit into.",
  "card1num": "01 / IN PERSON",
  "card1h": "One-on-one <span class='serif-i'>training</span>",
  "card1p": "Sessions built entirely around you — your movement, your energy on the day, and the next small step toward your goal. Full attention, honest feedback, nothing generic.",
  "c1a": "Personal plan",
  "c1b": "Technique coaching",
  "c1c": "Your pace",
  "askAbout": "Ask about this <span class='arr'>→</span>",
  "card2num": "02 / STRENGTH",
  "card2h": "Strength <span class='serif-i'>training</span>",
  "card2p": "Progressive, considered strength work that builds capability you can feel everywhere — in the gym, at work, and in everyday life. Stronger, step by step.",
  "c2a": "Progressive load",
  "c2b": "Movement quality",
  "c2c": "Confidence",
  "card3num": "03 / ONLINE",
  "card3h": "Online <span class='serif-i'>coaching</span>",
  "card3p": "The same personal approach, wherever you are. A plan that travels with you, check-ins that keep you honest, and guidance that adapts as life changes.",
  "c3a": "Train anywhere",
  "c3b": "Regular check-ins",
  "c3c": "Flexible",
  "methodCaption": "A practice that<br/><span class='serif-i'>grows with you.</span>",
  "methodEyebrow": "The method",
  "methodH": "Progress with<br/><span class='serif-i'>a purpose.</span>",
  "methodIntro": "No random workouts, no chasing exhaustion for its own sake. A simple cycle that repeats as you grow — tap each step to see how it works.",
  "step1t": "Understand",
  "step1p": "We start with a real conversation: your goals, your history, what has worked before and what has not. Your starting point is the plan’s foundation.",
  "step2t": "Build",
  "step2p": "Training is built around your life — the time you have, the equipment you can reach, the energy you bring. A plan you can actually keep.",
  "step3t": "Progress",
  "step3p": "As you adapt, the work evolves with you — a little more load, a little more skill, a little more confidence. Progress you can point to.",
  "step4t": "Refine",
  "step4p": "Goals change, life changes. We review, adjust and refine — so the practice keeps fitting the person you are becoming.",
  "storiesFig": "<b>Every path is personal</b> Wherever you are starting from, there is a way forward that fits you.",
  "storiesH": "No two paths<br/>look the <span class='serif-i'>same.</span>",
  "storiesP": "Some people arrive ready to chase a big goal. Others just want to move without second-guessing themselves. The coaching adapts — pick the starting point that sounds most like you.",
  "pathsAria": "Starting points",
  "pathBtn1": "Starting out",
  "pathBtn2": "Coming back",
  "pathBtn3": "Levelling up",
  "path1t": "Starting <span class='serif-i'>out</span>",
  "path1p": "New to training, or the gym has never quite felt like your place. We begin with the fundamentals, build confidence in every movement, and let momentum do the rest — no experience needed, no judgement, ever.",
  "path2t": "Coming <span class='serif-i'>back</span>",
  "path2p": "Life got busy and the routine slipped — it happens to everyone. We rebuild steadily from where you are now, not where you left off, so progress feels encouraging instead of punishing.",
  "path3t": "Levelling <span class='serif-i'>up</span>",
  "path3p": "Already training but plateaued, or chasing a specific goal. Considered programming, honest feedback and small refinements that compound into strength you can measure.",
  "ctaH": "Make room for<br/><span class='serif-i'>your strength.</span>",
  "ctaP": "It starts with one honest conversation about where you are and where you would like to be. No pressure, no obligation.",
  "ctaBtn": "Let’s start a conversation <span class='arr'>→</span>",
  "faqEyebrow": "Questions",
  "faqH": "Before we<br/><span class='serif-i'>get started.</span>",
  "faqIntro": "The things people usually ask first. Anything else on your mind? MOTI can help you shape your first message.",
  "talkMoti": "Talk to MOTI",
  "talkMotiArr": "Talk to MOTI <span class='arr'>→</span>",
  "faq1q": "Who is personal training for?",
  "faq1a": "Anyone who wants guidance that fits them personally — whether you are brand new to training, returning after a break, or working toward a specific goal. The coaching meets you where you are.",
  "faq2q": "Do I need previous gym experience?",
  "faq2a": "Not at all. Many people start with no gym background. We begin with the fundamentals, build confidence in how you move, and progress at a pace that feels right for you.",
  "faq3q": "Do you offer online coaching?",
  "faq3a": "Yes. Online coaching brings the same personal approach to wherever you train — a plan built around your life, with regular check-ins and adjustments as you progress.",
  "faq4q": "How do I get started?",
  "faq4a": "With a conversation. Tell MOTI what you would like more room for, and use that as the start of your first message — or reach out through the contact details below once they are published.",
  "faq5q": "Where are sessions held?",
  "faq5a": "Session locations are confirmed directly with the coach when you get in touch, alongside the option of training online from anywhere.",
  "contactH": "Your goals deserve<br/><span class='serif-i'>a real conversation.</span>",
  "contactP": "No forms that disappear into the void, no pressure to commit. Just a conversation about what you want, what is realistic, and whether coaching together is the right fit.",
  "prepareMsg": "Prepare my first message <span class='arr'>→</span>",
  "detailsHead": "The details",
  "fastestReply": "Fastest reply",
  "detailsPending": "Coach details pending",
  "detailsNote": "<b>Message Dahlia on Snapchat: @pricilladegrant.</b> MOTI can help you draft your first message so it is ready to copy and paste into Snapchat.",
  "footBrandP": "Personal training that meets you where you are — and helps you move toward the strongest version of yourself.",
  "footExplore": "Explore",
  "footStart": "Start",
  "backTop": "Back to top ↑",
  "footCopy": "THE / COACH — Personal Training",
  "footTagline": "Your goals · Your pace · Your strong",
  "offerAria": "Welcome offer",
  "offerDismissAria": "Dismiss offer",
  "offerEyebrow": "Welcome offer",
  "offerText": "A special welcome offer for new clients — ask Dahlia for today's details.",
  "offerExpired": "This welcome offer window has ended — message Dahlia on Snapchat and ask about current offers.",
  "offerClaim": "Claim your offer <span class='arr'>→</span>",
  "speechDefault": "Hi, I’m <b>MOTI</b> — I help you find the words for your first message to the coach. It takes less than a minute.",
  "speechSelected": "<b>“{goal}”</b> — a great place to start. Add anything else you would like the coach to know, or skip straight ahead.",
  "speechStep2": "Almost there. A line or two helps the coach understand your world — but <b>only if you feel like it</b>.",
  "speechStep3": "That is your starting point, ready to send. <b>Stronger starts here</b> — whenever you are ready.",
  "motiStart": "Start here",
  "motiTitle": "What would you like<br/><span class='serif-i'>more room for?</span>",
  "motiSub": "Pick the one that feels closest. There is no wrong answer — it simply gives the conversation a starting point.",
  "goalAria": "Your goal",
  "goal1t": "Build strength",
  "goal1s": "Feel capable, in and out of the gym",
  "goal2t": "Move with more confidence",
  "goal2s": "Trust your body in everyday movement",
  "goal3t": "Find a steadier routine",
  "goal3s": "Training that fits your real life",
  "goal4t": "Improve everyday movement",
  "goal4s": "Energy, posture and ease, day to day",
  "goal5t": "Lose weight",
  "goal5s": "Sustainable habits, no crash diets",
  "goal6t": "Explore personal coaching",
  "goal6s": "Not sure yet — and that is fine",
  "askEyebrow": "Ask MOTI anything",
  "tabGuided": "Guided steps",
  "tabAsk": "Ask MOTI",
  "motiTabsAria": "MOTI options",
  "askTitle": "What can MOTI<br/><span class='serif-i'>help with?</span>",
  "askSub": "Ask about online coaching, getting started, or what working with Dahlia looks like.",
  "summaryOffer": "Welcome offer ends in {time} — mention it when you message Dahlia.",
  "chatPh": "Ask about online coaching…",
  "askMotiAria": "Ask MOTI",
  "askBtn": "Ask",
  "chatNote": "Live chat replies are generated by Google Gemini when switched on. Please don't share sensitive health details.",
  "typing": "MOTI is typing…",
  "chatFallback": "Live chat isn't switched on just yet — but the guided steps work beautifully. Tap Guided steps and I'll prepare your first message to Dahlia.",
  "continueBtn": "Continue <span class='arr'>→</span>",
  "step2Eyebrow": "One more thing",
  "step2Title": "Anything the coach<br/><span class='serif-i'>should know?</span>",
  "step2Sub": "Optional — a sentence or two about your experience, your schedule, or what has held you back before.",
  "qExp": "Experience",
  "qDays": "Days per week",
  "qEquip": "Equipment",
  "qTimeline": "Timeline",
  "qLimit": "Limitations or injuries (optional)",
  "qName": "Your name (optional)",
  "qContact": "Preferred contact (optional)",
  "selectPh": "Select…",
  "optExp1": "Complete beginner",
  "optExp2": "Some experience",
  "optExp3": "Training regularly",
  "optExp4": "Returning after a break",
  "optDays1": "2 days",
  "optDays2": "3 days",
  "optDays3": "4 days",
  "optDays4": "5+ days",
  "optNotSure": "Not sure yet",
  "optEquip1": "Full gym",
  "optEquip2": "Dumbbells at home",
  "optEquip3": "Bodyweight only",
  "optTime1": "Start as soon as possible",
  "optTime2": "Within a month",
  "optTime3": "Just exploring",
  "limitPh": "Prefer not to say is fine",
  "contactPh": "Snapchat, Instagram, email…",
  "notePh": "e.g. I trained a few years ago and want to get back into a routine that fits around work…",
  "seeStart": "See my starting point <span class='arr'>→</span>",
  "backBtn": "Back",
  "step3Eyebrow": "Your starting point",
  "step3Title": "Ready when<br/><span class='serif-i'>you are.</span>",
  "summaryEyebrow": "Your first message",
  "summaryNote": "Your message stays in English so Dahlia can read it.",
  "snapExplain": "Send it to Dahlia on Snapchat <b>@pricilladegrant</b>. Snapchat doesn't support pre-filled messages, so we'll copy your message first — just paste it there.",
  "snapBtn": "Copy & open Snapchat",
  "snapCopied": "Copied — paste it in Snapchat ✓",
  "copyBtn": "Copy my message",
  "copied": "Copied ✓",
  "restartBtn": "Start again",
  "closeAria": "Close",
  "gIntro": "Hi, I’m MOTI 👋 I’ll ask a few quick questions — just tap what fits you. Less than a minute, promise.",
  "gQGoal": "First up: what would you like more room for?",
  "gQExp": "How much training experience do you have?",
  "gQDays": "How many days a week could you realistically train?",
  "gQEquip": "What equipment do you have access to?",
  "gQTimeline": "When would you like to get started?",
  "gQLimit": "Anything Dahlia should know about limitations or injuries? Only share what you’re comfortable with.",
  "gQLimitNote": "Jot it down in your own words. Dahlia adapts training around professional guidance — and a doctor or physio is the right call for pain or injuries.",
  "gQName": "Almost done! What should Dahlia call you? (optional)",
  "gQContact": "And the best way for Dahlia to reach you? (optional)",
  "gQNote": "Last one: anything else you’d like Dahlia to know? (optional)",
  "gSkip": "Skip",
  "gSend": "Send",
  "gNamePh": "Your name",
  "gLimitNotePh": "e.g. Old knee injury, cleared by my physio…",
  "gNotePh": "Anything else…",
  "gLimitNone": "None",
  "gLimitPrivate": "Prefer not to say",
  "gLimitAdd": "Add a note",
  "optEquipBands": "Resistance bands",
  "gReactGoal": "Great choice 💪 Dahlia builds her online coaching around exactly that.",
  "gReactExp": "Perfect — that helps Dahlia pitch your plan at just the right level.",
  "gReactDays": "Nice, that’s a rhythm we can work with 🎯",
  "gReactEquip": "Great, there’s plenty we can do with that.",
  "gReactTimeline": "Exciting — Dahlia will love hearing that!",
  "gReactLimitNone": "Good to know, thanks for telling me.",
  "gReactLimitPrivate": "Of course, no problem at all 🤝",
  "gReactLimitNote": "Thanks for sharing that — Dahlia will keep it in mind.",
  "gReactName": "Lovely to meet you{name}! 😊",
  "gReactContact": "Perfect, noted 📩",
  "gReactNote": "Got it, I’ll pass that on.",
  "gReactSkip": "No worries, we can skip that one 👍",
  "gSummaryIntro": "That’s everything 🎉 I’ve drafted your first message to Dahlia — have a read:",
  "gProgressAria": "Your progress",
  "gChipsAria": "Choose an answer",
  "gGuidedTitle": "Let’s find your starting point",
  "teaserText": "Hi! I’m MOTI 👋 Want help getting started?",
  "teaserCloseAria": "Dismiss MOTI message",
  "ctaStartMoti": "Start with MOTI",
  "ctaSnapchat": "Snapchat",
  "motiAlt": "MOTI, your friendly coaching assistant",
  "gSummaryIntroName": "That’s everything, {name} 🎉 I’ve drafted your first message to Dahlia — have a read:",
  "gEncStart": "You’ve got this 💪",
  "gEncHalf": "Halfway there!",
  "gEncAlmost": "Almost there!",
  "gEncDone": "You did it 🎉",
  "gQGender": "Quick one 😄 — who should guide you?",
  "gGenderFemale": "Female MOTI",
  "gGenderFemaleSub": "Warm, strong & motivating 💪",
  "gGenderMale": "Male MOTI",
  "gGenderMaleSub": "Calm, strong & motivating 💪",
  "gReactGender": "Love it! 😊 I’ll be your guide from here.",
  "genderToggleAria": "Choose your MOTI guide",
  "genderFemaleAria": "Female MOTI guide",
  "genderMaleAria": "Male MOTI guide",
  "leadBtn": "📩 Leave your question",
  "leadTitle": "Leave your question 📩",
  "leadIntro": "I’ll pass it on and we’ll get back to you. Just your name, email and question:",
  "leadName": "Your name",
  "leadNamePh": "Your name",
  "leadEmail": "Your email",
  "leadEmailPh": "you@example.com",
  "leadQuestion": "Your question",
  "leadQuestionPh": "What would you like to know?",
  "leadSend": "Send my question 🚀",
  "leadCancel": "Cancel",
  "leadPrivacy": "🔒 Your details are only used to reply to your question.",
  "leadInvalid": "Please add your name, a valid email and your question 🙏",
  "leadSuccessWhats": "Done! 🎉 Your question is ready in WhatsApp — just press send there and we’ll get back to you.",
  "leadSuccessSnap": "Done! 🎉 I copied your question — paste it in Snapchat and we’ll get back to you."
 },
 "es": {
  "docTitle": "THE / COACH — Entrenamiento personal",
  "metaDesc": "Un coaching que te encuentra donde estás y te ayuda a avanzar hacia tu versión más fuerte.",
  "brandTag": "ENTRENAMIENTO PERSONAL",
  "brandAria": "THE COACH — inicio",
  "primaryAria": "Principal",
  "menuAria": "Menú",
  "navAbout": "Acerca de",
  "navTraining": "Entrenamiento",
  "navMethod": "Método",
  "navStories": "Historias",
  "navContact": "Contacto",
  "letsTalk": "Hablemos",
  "themeDark": "Cambiar a modo oscuro",
  "themeLight": "Cambiar a modo claro",
  "langAria": "Idioma",
  "menuOpen": "Abrir menú",
  "menuClose": "Cerrar menú",
  "heroEyebrow": "Entrenamiento personal · Individual y en línea",
  "heroTitle": "Más fuerte<span class='l2'>empieza aquí<span class='dot'>.</span></span>",
  "heroSub": "Un coaching que te encuentra donde estás y te ayuda a avanzar hacia tu versión más fuerte.",
  "startJourney": "Empieza tu camino <span class='arr'>→</span>",
  "seeHow": "Mira cómo funciona",
  "meta1t": "Individual",
  "meta1s": "Cada sesión diseñada<br/>para ti",
  "meta2t": "Fuerza",
  "meta2s": "Un progreso que puedes<br/>sentir y medir",
  "meta3t": "En línea",
  "meta3s": "Un coaching que se adapta<br/>a tu vida, estés donde estés",
  "heroBadgeT": "Tu ritmo. Tu fuerza.",
  "heroBadgeS": "Ningún camino es igual a otro.",
  "mq1": "Fuerza",
  "mq2": "Confianza",
  "mq3": "Rutina",
  "mq4": "Movimiento",
  "mq5": "Tu ritmo",
  "mq6": "Tu fuerza",
  "altHero": "Entrenadora de pie en el gimnasio con un cronómetro, lista para una sesión",
  "altAbout": "Retrato en primer plano de la entrenadora sonriendo en el gimnasio",
  "altCard1": "Entrenadora en una sesión individual de consulta con una clienta en el gimnasio",
  "altCard2": "Atleta haciendo peso muerto con kettlebell en un gimnasio con ambiente oscuro",
  "altCard3": "Clienta siguiendo una sesión de coaching en línea en su laptop en casa",
  "altMethod": "Atleta entrenando con cuerdas de batalla en un gimnasio oscuro",
  "altStories": "Entrenadora conversando sobre metas de entrenamiento con una clienta durante una sesión",
  "spinText": "Tus metas · Tu ritmo · Tu fuerza · ",
  "aboutEyebrow": "Acerca de la entrenadora",
  "aboutH": "La fuerza se ve<br/>distinta en <span class='serif-i'>cada persona.</span>",
  "aboutP1": "Sea lo que sea que te traiga aquí — una meta que llevas años cargando, una rutina que se perdió o simplemente la sensación de que ya es hora — el trabajo empieza <b>donde realmente estás</b>, no donde un programa supone que deberías estar.",
  "aboutP2": "Tu experiencia, tu horario y tu vida dan forma al plan. El entrenamiento se construye para encajar con ellos y se ajusta a medida que te vuelves más fuerte, más constante y con más confianza en cómo te mueves.",
  "prin1t": "Encontrarte donde estás",
  "prin1s": "Primero, tu punto de partida",
  "prin2t": "Avanzar a tu ritmo",
  "prin2s": "Progreso, no presión",
  "prin3t": "Define la fuerza a tu manera",
  "prin3s": "Tu meta, tus términos",
  "aboutSign": "«Tus metas, tu ritmo.<br/>Tu propia definición de <em>fuerte.</em>»",
  "trainH": "Un coaching pensado.<br/><span class='serif-i'>Hecho personal.</span>",
  "trainIntro": "Tres formas de trabajar juntos, cada una diseñada según tus metas, tu experiencia y la vida en la que tu entrenamiento debe encajar.",
  "card1num": "01 / PRESENCIAL",
  "card1h": "Entrenamiento <span class='serif-i'>individual</span>",
  "card1p": "Sesiones construidas totalmente para ti: tu movimiento, tu energía del día y el siguiente paso pequeño hacia tu meta. Atención completa, comentarios honestos, nada genérico.",
  "c1a": "Plan personal",
  "c1b": "Coaching de técnica",
  "c1c": "Tu ritmo",
  "askAbout": "Pregunta por esto <span class='arr'>→</span>",
  "card2num": "02 / FUERZA",
  "card2h": "Entrenamiento de <span class='serif-i'>fuerza</span>",
  "card2p": "Un trabajo de fuerza progresivo y bien pensado que construye una capacidad que sientes en todas partes: en el gimnasio, en el trabajo y en la vida diaria. Más fuerte, paso a paso.",
  "c2a": "Carga progresiva",
  "c2b": "Calidad de movimiento",
  "c2c": "Confianza",
  "card3num": "03 / EN LÍNEA",
  "card3h": "Coaching <span class='serif-i'>en línea</span>",
  "card3p": "El mismo enfoque personal, estés donde estés. Un plan que viaja contigo, seguimientos que te mantienen honesto y una guía que se adapta cuando la vida cambia.",
  "c3a": "Entrena donde sea",
  "c3b": "Seguimientos regulares",
  "c3c": "Flexible",
  "methodCaption": "Una práctica que<br/><span class='serif-i'>crece contigo.</span>",
  "methodEyebrow": "El método",
  "methodH": "Progreso con<br/><span class='serif-i'>un propósito.</span>",
  "methodIntro": "Nada de entrenamientos al azar ni de buscar el agotamiento por sí mismo. Un ciclo simple que se repite a medida que creces: toca cada paso para ver cómo funciona.",
  "step1t": "Entender",
  "step1p": "Empezamos con una conversación real: tus metas, tu historial, lo que ha funcionado antes y lo que no. Tu punto de partida es la base del plan.",
  "step2t": "Construir",
  "step2p": "El entrenamiento se construye alrededor de tu vida: el tiempo que tienes, el equipo al que puedes acceder, la energía que traes. Un plan que realmente puedes mantener.",
  "step3t": "Progresar",
  "step3p": "A medida que te adaptas, el trabajo evoluciona contigo: un poco más de carga, un poco más de técnica, un poco más de confianza. Un progreso que puedes señalar.",
  "step4t": "Refinar",
  "step4p": "Las metas cambian, la vida cambia. Revisamos, ajustamos y refinamos, para que la práctica siga encajando con la persona en la que te estás convirtiendo.",
  "storiesFig": "<b>Cada camino es personal</b> Empieces donde empieces, hay una forma de avanzar que encaja contigo.",
  "storiesH": "Ningún camino<br/>se ve <span class='serif-i'>igual.</span>",
  "storiesP": "Algunas personas llegan listas para perseguir una gran meta. Otras solo quieren moverse sin dudar de sí mismas. El coaching se adapta: elige el punto de partida que más se parece a ti.",
  "pathsAria": "Puntos de partida",
  "pathBtn1": "Empezando",
  "pathBtn2": "Volviendo",
  "pathBtn3": "Subiendo de nivel",
  "path1t": "<span class='serif-i'>Empezando</span>",
  "path1p": "Nuevo en el entrenamiento, o el gimnasio nunca se ha sentido como tu lugar. Empezamos con lo básico, construimos confianza en cada movimiento y dejamos que el impulso haga el resto: sin experiencia necesaria y sin juicios, nunca.",
  "path2t": "<span class='serif-i'>Volviendo</span>",
  "path2p": "La vida se complicó y la rutina se perdió: le pasa a todo el mundo. Reconstruimos con constancia desde donde estás ahora, no desde donde lo dejaste, para que el progreso se sienta motivador y no un castigo.",
  "path3t": "Subiendo de <span class='serif-i'>nivel</span>",
  "path3p": "Ya entrenas pero estás estancado, o persigues una meta específica. Una programación bien pensada, comentarios honestos y pequeños ajustes que se acumulan en una fuerza que puedes medir.",
  "ctaH": "Haz espacio para<br/><span class='serif-i'>tu fuerza.</span>",
  "ctaP": "Empieza con una conversación honesta sobre dónde estás y dónde te gustaría estar. Sin presión, sin compromiso.",
  "ctaBtn": "Empecemos una conversación <span class='arr'>→</span>",
  "faqEyebrow": "Preguntas",
  "faqH": "Antes de<br/><span class='serif-i'>empezar.</span>",
  "faqIntro": "Lo que la gente suele preguntar primero. ¿Algo más en mente? MOTI puede ayudarte a dar forma a tu primer mensaje.",
  "talkMoti": "Habla con MOTI",
  "talkMotiArr": "Habla con MOTI <span class='arr'>→</span>",
  "faq1q": "¿Para quién es el entrenamiento personal?",
  "faq1a": "Para cualquiera que quiera una guía que se adapte a él personalmente, ya sea nuevo en el entrenamiento, regresando después de una pausa o trabajando hacia una meta específica. El coaching te encuentra donde estás.",
  "faq2q": "¿Necesito experiencia previa en el gimnasio?",
  "faq2a": "Para nada. Muchas personas empiezan sin experiencia en el gimnasio. Empezamos con lo básico, construimos confianza en cómo te mueves y avanzamos a un ritmo que se siente bien para ti.",
  "faq3q": "¿Ofreces coaching en línea?",
  "faq3a": "Sí. El coaching en línea lleva el mismo enfoque personal a donde sea que entrenes: un plan construido alrededor de tu vida, con seguimientos regulares y ajustes a medida que avanzas.",
  "faq4q": "¿Cómo empiezo?",
  "faq4a": "Con una conversación. Dile a MOTI para qué te gustaría hacer más espacio y úsalo como inicio de tu primer mensaje, o contáctanos a través de los datos de contacto siguientes una vez publicados.",
  "faq5q": "¿Dónde se realizan las sesiones?",
  "faq5a": "Los lugares de las sesiones se confirman directamente con la entrenadora cuando te pongas en contacto, junto con la opción de entrenar en línea desde cualquier lugar.",
  "contactH": "Tus metas merecen<br/><span class='serif-i'>una conversación real.</span>",
  "contactP": "Nada de formularios que desaparecen en el vacío ni presión para comprometerte. Solo una conversación sobre lo que quieres, lo que es realista y si entrenar juntos es la opción adecuada.",
  "prepareMsg": "Preparar mi primer mensaje <span class='arr'>→</span>",
  "detailsHead": "Los detalles",
  "fastestReply": "Respuesta más rápida",
  "detailsPending": "Datos de la entrenadora pendientes",
  "detailsNote": "<b>Escríbele a Dahlia en Snapchat: @pricilladegrant.</b> MOTI puede ayudarte a redactar tu primer mensaje para que esté listo para copiar y pegar en Snapchat.",
  "footBrandP": "Entrenamiento personal que te encuentra donde estás y te ayuda a avanzar hacia tu versión más fuerte.",
  "footExplore": "Explorar",
  "footStart": "Empezar",
  "backTop": "Volver arriba ↑",
  "footCopy": "THE / COACH — Entrenamiento personal",
  "footTagline": "Tus metas · Tu ritmo · Tu fuerza",
  "offerAria": "Oferta de bienvenida",
  "offerDismissAria": "Cerrar oferta",
  "offerEyebrow": "Oferta de bienvenida",
  "offerText": "Una oferta especial de bienvenida para nuevos clientes: pregúntale a Dahlia por los detalles de hoy.",
  "offerExpired": "Esta ventana de oferta de bienvenida ha terminado: escríbele a Dahlia en Snapchat y pregúntale por las ofertas actuales.",
  "offerClaim": "Reclama tu oferta <span class='arr'>→</span>",
  "speechDefault": "Hola, soy <b>MOTI</b>: te ayudo a encontrar las palabras para tu primer mensaje a la entrenadora. Toma menos de un minuto.",
  "speechSelected": "<b>«{goal}»</b>: un gran punto de partida. Agrega cualquier otra cosa que quieras que la entrenadora sepa, o sigue adelante.",
  "speechStep2": "Casi listo. Una línea o dos ayuda a la entrenadora a entender tu mundo, pero <b>solo si te apetece</b>.",
  "speechStep3": "Ese es tu punto de partida, listo para enviar. <b>Más fuerte empieza aquí</b>, cuando estés listo.",
  "motiStart": "Empieza aquí",
  "motiTitle": "¿Para qué te gustaría<br/><span class='serif-i'>hacer más espacio?</span>",
  "motiSub": "Elige la opción que sientas más cercana. No hay respuesta incorrecta: simplemente le da un punto de partida a la conversación.",
  "goalAria": "Tu meta",
  "goal1t": "Ganar fuerza",
  "goal1s": "Siéntete capaz, dentro y fuera del gimnasio",
  "goal2t": "Moverme con más confianza",
  "goal2s": "Confía en tu cuerpo en el movimiento diario",
  "goal3t": "Encontrar una rutina más constante",
  "goal3s": "Un entrenamiento que encaja con tu vida real",
  "goal4t": "Mejorar el movimiento diario",
  "goal4s": "Energía, postura y comodidad, día a día",
  "goal5t": "Perder peso",
  "goal5s": "Hábitos sostenibles, sin dietas extremas",
  "goal6t": "Explorar el coaching personal",
  "goal6s": "Aún no estoy seguro, y está bien",
  "askEyebrow": "Pregúntale a MOTI lo que sea",
  "tabGuided": "Pasos guiados",
  "tabAsk": "Preguntar a MOTI",
  "motiTabsAria": "Opciones de MOTI",
  "askTitle": "¿En qué puede<br/><span class='serif-i'>ayudarte MOTI?</span>",
  "askSub": "Pregunta sobre el coaching en línea, cómo empezar o cómo es trabajar con Dahlia.",
  "summaryOffer": "La oferta de bienvenida termina en {time}: menciónala cuando le escribas a Dahlia.",
  "chatPh": "Pregunta sobre el coaching en línea…",
  "askMotiAria": "Preguntar a MOTI",
  "askBtn": "Preguntar",
  "chatNote": "Las respuestas del chat en vivo las genera Google Gemini cuando está activado. Por favor no compartas datos sensibles de salud.",
  "typing": "MOTI está escribiendo…",
  "chatFallback": "El chat en vivo aún no está activado, pero los pasos guiados funcionan de maravilla. Toca Pasos guiados y prepararé tu primer mensaje para Dahlia.",
  "continueBtn": "Continuar <span class='arr'>→</span>",
  "step2Eyebrow": "Una cosa más",
  "step2Title": "¿Algo que la entrenadora<br/><span class='serif-i'>debería saber?</span>",
  "step2Sub": "Opcional: una o dos frases sobre tu experiencia, tu horario o lo que te ha frenado antes.",
  "qExp": "Experiencia",
  "qDays": "Días por semana",
  "qEquip": "Equipo",
  "qTimeline": "Plazo",
  "qLimit": "Limitaciones o lesiones (opcional)",
  "qName": "Tu nombre (opcional)",
  "qContact": "Contacto preferido (opcional)",
  "selectPh": "Selecciona…",
  "optExp1": "Principiante total",
  "optExp2": "Algo de experiencia",
  "optExp3": "Entreno regularmente",
  "optExp4": "Volviendo después de una pausa",
  "optDays1": "2 días",
  "optDays2": "3 días",
  "optDays3": "4 días",
  "optDays4": "5+ días",
  "optNotSure": "Aún no lo sé",
  "optEquip1": "Gimnasio completo",
  "optEquip2": "Mancuernas en casa",
  "optEquip3": "Solo peso corporal",
  "optTime1": "Empezar lo antes posible",
  "optTime2": "En un mes",
  "optTime3": "Solo estoy explorando",
  "limitPh": "Prefiero no decirlo también está bien",
  "contactPh": "Snapchat, Instagram, correo…",
  "notePh": "Ej.: entrené hace unos años y quiero volver a una rutina que encaje con mi trabajo…",
  "seeStart": "Ver mi punto de partida <span class='arr'>→</span>",
  "backBtn": "Atrás",
  "step3Eyebrow": "Tu punto de partida",
  "step3Title": "Listo cuando<br/><span class='serif-i'>tú lo estés.</span>",
  "summaryEyebrow": "Tu primer mensaje",
  "summaryNote": "Tu mensaje se queda en inglés para que Dahlia pueda leerlo.",
  "snapExplain": "Envíalo a Dahlia en Snapchat <b>@pricilladegrant</b>. Snapchat no admite mensajes prellenados, así que primero copiaremos tu mensaje: solo pégalo allí.",
  "snapBtn": "Copiar y abrir Snapchat",
  "snapCopied": "Copiado: pégalo en Snapchat ✓",
  "copyBtn": "Copiar mi mensaje",
  "copied": "Copiado ✓",
  "restartBtn": "Empezar de nuevo",
  "closeAria": "Cerrar",
  "gIntro": "Hola, soy MOTI 👋 Te haré unas preguntas rápidas: solo toca lo que encaje contigo. Menos de un minuto, prometido.",
  "gQGoal": "Primero: ¿para qué te gustaría tener más espacio?",
  "gQExp": "¿Cuánta experiencia de entrenamiento tienes?",
  "gQDays": "¿Cuántos días a la semana podrías entrenar de forma realista?",
  "gQEquip": "¿A qué equipo tienes acceso?",
  "gQTimeline": "¿Cuándo te gustaría empezar?",
  "gQLimit": "¿Algo que Dahlia deba saber sobre limitaciones o lesiones? Comparte solo lo que te resulte cómodo.",
  "gQLimitNote": "Escríbelo con tus propias palabras. Dahlia adapta el entrenamiento a la orientación profesional, y ante dolor o lesiones lo correcto es consultar a un médico o fisioterapeuta.",
  "gQName": "¡Ya casi! ¿Cómo debería llamarte Dahlia? (opcional)",
  "gQContact": "¿Y cuál es la mejor forma de que Dahlia te contacte? (opcional)",
  "gQNote": "Última: ¿algo más que quieras que Dahlia sepa? (opcional)",
  "gSkip": "Omitir",
  "gSend": "Enviar",
  "gNamePh": "Tu nombre",
  "gLimitNotePh": "Ej.: lesión antigua de rodilla, con alta de mi fisio…",
  "gNotePh": "Algo más…",
  "gLimitNone": "Ninguna",
  "gLimitPrivate": "Prefiero no decirlo",
  "gLimitAdd": "Añadir una nota",
  "optEquipBands": "Bandas de resistencia",
  "gReactGoal": "Gran elección 💪 Dahlia construye su coaching en línea justo alrededor de eso.",
  "gReactExp": "Perfecto: eso ayuda a Dahlia a ajustar tu plan al nivel justo.",
  "gReactDays": "Bien, es un ritmo con el que podemos trabajar 🎯",
  "gReactEquip": "Genial, con eso podemos hacer mucho.",
  "gReactTimeline": "¡Qué emoción! A Dahlia le encantará saberlo.",
  "gReactLimitNone": "Bien saberlo, gracias por contármelo.",
  "gReactLimitPrivate": "Claro, sin ningún problema 🤝",
  "gReactLimitNote": "Gracias por compartirlo: Dahlia lo tendrá en cuenta.",
  "gReactName": "¡Encantado de conocerte{name}! 😊",
  "gReactContact": "Perfecto, anotado 📩",
  "gReactNote": "Entendido, se lo pasaré.",
  "gReactSkip": "Sin problema, podemos omitir eso 👍",
  "gSummaryIntro": "Eso es todo 🎉 Preparé tu primer mensaje para Dahlia: échale un vistazo:",
  "gProgressAria": "Tu progreso",
  "gChipsAria": "Elige una respuesta",
  "gGuidedTitle": "Encontremos tu punto de partida",
  "teaserText": "¡Hola! Soy MOTI 👋 ¿Quieres ayuda para empezar?",
  "teaserCloseAria": "Cerrar el mensaje de MOTI",
  "ctaStartMoti": "Empezar con MOTI",
  "ctaSnapchat": "Snapchat",
  "motiAlt": "MOTI, tu asistente amable de coaching",
  "gSummaryIntroName": "Eso es todo, {name} 🎉 Preparé tu primer mensaje para Dahlia: échale un vistazo:",
  "gEncStart": "Tú puedes 💪",
  "gEncHalf": "¡Ya vas por la mitad!",
  "gEncAlmost": "¡Ya casi!",
  "gEncDone": "¡Lo lograste 🎉",
  "gQGender": "Una rápida 😄: ¿quién quieres que te guíe?",
  "gGenderFemale": "MOTI femenina",
  "gGenderFemaleSub": "Cercana, fuerte y motivadora 💪",
  "gGenderMale": "MOTI masculino",
  "gGenderMaleSub": "Tranquilo, fuerte y motivador 💪",
  "gReactGender": "¡Me encanta! 😊 Yo te guiaré desde aquí.",
  "genderToggleAria": "Elige tu guía MOTI",
  "genderFemaleAria": "Guía MOTI femenina",
  "genderMaleAria": "Guía MOTI masculino",
  "leadBtn": "📩 Deja tu pregunta",
  "leadTitle": "Deja tu pregunta 📩",
  "leadIntro": "Se la pasaré al equipo y te responderemos. Solo tu nombre, correo y pregunta:",
  "leadName": "Tu nombre",
  "leadNamePh": "Tu nombre",
  "leadEmail": "Tu correo",
  "leadEmailPh": "tu@ejemplo.com",
  "leadQuestion": "Tu pregunta",
  "leadQuestionPh": "¿Qué quieres saber?",
  "leadSend": "Enviar mi pregunta 🚀",
  "leadCancel": "Cancelar",
  "leadPrivacy": "🔒 Tus datos solo se usan para responder a tu pregunta.",
  "leadInvalid": "Añade tu nombre, un correo válido y tu pregunta 🙏",
  "leadSuccessWhats": "¡Listo! 🎉 Tu pregunta está preparada en WhatsApp: solo pulsa enviar allí y te responderemos.",
  "leadSuccessSnap": "¡Listo! 🎉 Copié tu pregunta: pégala en Snapchat y te responderemos."
 },
 "fr": {
  "docTitle": "THE / COACH — Entraînement personnel",
  "metaDesc": "Un coaching qui vous rejoint là où vous êtes, puis vous aide à avancer vers la version la plus forte de vous-même.",
  "brandTag": "ENTRAÎNEMENT PERSONNEL",
  "brandAria": "THE COACH — accueil",
  "primaryAria": "Principal",
  "menuAria": "Menu",
  "navAbout": "À propos",
  "navTraining": "Entraînement",
  "navMethod": "Méthode",
  "navStories": "Parcours",
  "navContact": "Contact",
  "letsTalk": "Parlons-en",
  "themeDark": "Passer en mode sombre",
  "themeLight": "Passer en mode clair",
  "langAria": "Langue",
  "menuOpen": "Ouvrir le menu",
  "menuClose": "Fermer le menu",
  "heroEyebrow": "Entraînement personnel · Individuel et en ligne",
  "heroTitle": "Plus fort<span class='l2'>commence ici<span class='dot'>.</span></span>",
  "heroSub": "Un coaching qui vous rejoint là où vous êtes, puis vous aide à avancer vers la version la plus forte de vous-même.",
  "startJourney": "Commencez votre parcours <span class='arr'>→</span>",
  "seeHow": "Découvrez comment ça marche",
  "meta1t": "Individuel",
  "meta1s": "Chaque séance pensée<br/>autour de vous",
  "meta2t": "Force",
  "meta2s": "Des progrès que vous pouvez<br/>ressentir et mesurer",
  "meta3t": "En ligne",
  "meta3s": "Un coaching qui s'adapte<br/>à votre vie, partout",
  "heroBadgeT": "Votre rythme. Votre force.",
  "heroBadgeS": "Aucun parcours ne se ressemble.",
  "mq1": "Force",
  "mq2": "Confiance",
  "mq3": "Routine",
  "mq4": "Mouvement",
  "mq5": "Votre rythme",
  "mq6": "Votre force",
  "altHero": "Coach debout dans la salle, chronomètre en main, prête pour une séance",
  "altAbout": "Portrait rapproché de la coach souriant chaleureusement dans la salle",
  "altCard1": "Coach en séance de consultation individuelle avec une cliente dans la salle",
  "altCard2": "Athlète effectuant un soulevé de terre avec kettlebell dans une salle sombre",
  "altCard3": "Cliente suivant une séance de coaching en ligne sur son ordinateur à la maison",
  "altMethod": "Athlète s'entraînant avec des cordes ondulatoires dans une salle sombre",
  "altStories": "Coach discutant des objectifs d'entraînement avec une cliente pendant une séance",
  "spinText": "Vos objectifs · Votre rythme · Votre force · ",
  "aboutEyebrow": "À propos de la coach",
  "aboutH": "La force prend une forme<br/>différente chez <span class='serif-i'>chacun.</span>",
  "aboutP1": "Quoi qui vous amène ici — un objectif que vous portez depuis des années, une routine qui a glissé, ou simplement le sentiment que c'est le moment — le travail commence <b>là où vous êtes vraiment</b>, pas là où un programme suppose que vous devriez être.",
  "aboutP2": "Votre expérience, votre emploi du temps et votre vie façonnent le plan. L'entraînement est conçu pour s'y adapter, puis ajusté à mesure que vous devenez plus fort, plus régulier et plus confiant dans vos mouvements.",
  "prin1t": "Vous rejoindre là où vous êtes",
  "prin1s": "Le point de départ d'abord",
  "prin2t": "Progresser à votre rythme",
  "prin2s": "Du progrès, pas de pression",
  "prin3t": "Définissez la force à votre façon",
  "prin3s": "Votre objectif, vos conditions",
  "aboutSign": "« Vos objectifs, votre rythme.<br/>Votre propre définition de la <em>force.</em> »",
  "trainH": "Un coaching réfléchi.<br/><span class='serif-i'>Rendu personnel.</span>",
  "trainIntro": "Trois façons de travailler ensemble — chacune façonnée autour de vos objectifs, de votre expérience et de la vie dans laquelle votre entraînement doit s'intégrer.",
  "card1num": "01 / EN PERSONNE",
  "card1h": "Entraînement <span class='serif-i'>individuel</span>",
  "card1p": "Des séances entièrement construites autour de vous — vos mouvements, votre énergie du jour et la prochaine petite étape vers votre objectif. Une attention totale, des retours honnêtes, rien de générique.",
  "c1a": "Plan personnel",
  "c1b": "Coaching technique",
  "c1c": "Votre rythme",
  "askAbout": "Posez vos questions <span class='arr'>→</span>",
  "card2num": "02 / FORCE",
  "card2h": "Entraînement de <span class='serif-i'>force</span>",
  "card2p": "Un travail de force progressif et réfléchi qui développe des capacités que vous ressentez partout — à la salle, au travail et dans la vie quotidienne. Plus fort, étape par étape.",
  "c2a": "Charge progressive",
  "c2b": "Qualité du mouvement",
  "c2c": "Confiance",
  "card3num": "03 / EN LIGNE",
  "card3h": "Coaching <span class='serif-i'>en ligne</span>",
  "card3p": "La même approche personnelle, où que vous soyez. Un plan qui voyage avec vous, des suivis qui vous gardent honnête et un accompagnement qui s'adapte aux changements de la vie.",
  "c3a": "Entraînez-vous partout",
  "c3b": "Suivis réguliers",
  "c3c": "Flexible",
  "methodCaption": "Une pratique qui<br/><span class='serif-i'>grandit avec vous.</span>",
  "methodEyebrow": "La méthode",
  "methodH": "Des progrès avec<br/><span class='serif-i'>un objectif.</span>",
  "methodIntro": "Pas d'entraînements au hasard, pas d'épuisement pour l'épuisement. Un cycle simple qui se répète à mesure que vous grandissez — touchez chaque étape pour voir comment ça marche.",
  "step1t": "Comprendre",
  "step1p": "Nous commençons par une vraie conversation : vos objectifs, votre historique, ce qui a fonctionné avant et ce qui n'a pas fonctionné. Votre point de départ est la fondation du plan.",
  "step2t": "Construire",
  "step2p": "L'entraînement est construit autour de votre vie — le temps dont vous disposez, l'équipement à votre portée, l'énergie que vous apportez. Un plan que vous pouvez vraiment tenir.",
  "step3t": "Progresser",
  "step3p": "À mesure que vous vous adaptez, le travail évolue avec vous — un peu plus de charge, un peu plus de technique, un peu plus de confiance. Des progrès concrets.",
  "step4t": "Affiner",
  "step4p": "Les objectifs changent, la vie change. Nous revoyons, ajustons et affinons — pour que la pratique continue de correspondre à la personne que vous devenez.",
  "storiesFig": "<b>Chaque parcours est personnel</b> Quel que soit votre point de départ, il existe une voie qui vous convient.",
  "storiesH": "Aucun parcours<br/>ne se <span class='serif-i'>ressemble.</span>",
  "storiesP": "Certaines personnes arrivent prêtes à poursuivre un grand objectif. D'autres veulent simplement bouger sans douter d'elles-mêmes. Le coaching s'adapte — choisissez le point de départ qui vous ressemble le plus.",
  "pathsAria": "Points de départ",
  "pathBtn1": "Je débute",
  "pathBtn2": "Je reprends",
  "pathBtn3": "Je passe au niveau supérieur",
  "path1t": "<span class='serif-i'>Débuter</span>",
  "path1p": "Nouveau dans l'entraînement, ou la salle n'a jamais vraiment été votre endroit. Nous commençons par les fondamentaux, construisons la confiance dans chaque mouvement et laissons l'élan faire le reste — aucune expérience requise, aucun jugement, jamais.",
  "path2t": "<span class='serif-i'>Reprendre</span>",
  "path2p": "La vie est devenue chargée et la routine a glissé — ça arrive à tout le monde. Nous reconstruisons progressivement à partir de là où vous êtes maintenant, pas de là où vous vous étiez arrêté, pour que les progrès soient encourageants plutôt que punitifs.",
  "path3t": "Passer au niveau <span class='serif-i'>supérieur</span>",
  "path3p": "Vous vous entraînez déjà mais vous stagnez, ou vous poursuivez un objectif précis. Une programmation réfléchie, des retours honnêtes et de petits ajustements qui se cumulent en une force mesurable.",
  "ctaH": "Faites de la place pour<br/><span class='serif-i'>votre force.</span>",
  "ctaP": "Cela commence par une conversation honnête sur là où vous êtes et là où vous aimeriez être. Sans pression, sans obligation.",
  "ctaBtn": "Commençons une conversation <span class='arr'>→</span>",
  "faqEyebrow": "Questions",
  "faqH": "Avant de<br/><span class='serif-i'>commencer.</span>",
  "faqIntro": "Les questions que l'on pose généralement en premier. Autre chose en tête ? MOTI peut vous aider à formuler votre premier message.",
  "talkMoti": "Parler à MOTI",
  "talkMotiArr": "Parler à MOTI <span class='arr'>→</span>",
  "faq1q": "À qui s'adresse l'entraînement personnel ?",
  "faq1a": "À toute personne qui souhaite un accompagnement adapté à elle personnellement — que vous débutiez, que vous repreniez après une pause ou que vous travailliez vers un objectif précis. Le coaching vous rejoint là où vous êtes.",
  "faq2q": "Ai-je besoin d'une expérience préalable en salle ?",
  "faq2a": "Pas du tout. Beaucoup de gens commencent sans aucune expérience en salle. Nous commençons par les fondamentaux, construisons la confiance dans vos mouvements et progressons à un rythme qui vous convient.",
  "faq3q": "Proposez-vous du coaching en ligne ?",
  "faq3a": "Oui. Le coaching en ligne apporte la même approche personnelle où que vous vous entraîniez — un plan construit autour de votre vie, avec des suivis réguliers et des ajustements au fil de vos progrès.",
  "faq4q": "Comment commencer ?",
  "faq4a": "Par une conversation. Dites à MOTI à quoi vous aimeriez faire plus de place et utilisez-le comme début de votre premier message — ou contactez-nous via les coordonnées ci-dessous une fois publiées.",
  "faq5q": "Où ont lieu les séances ?",
  "faq5a": "Les lieux des séances sont confirmés directement avec la coach lorsque vous la contactez, en plus de l'option de s'entraîner en ligne depuis n'importe où.",
  "contactH": "Vos objectifs méritent<br/><span class='serif-i'>une vraie conversation.</span>",
  "contactP": "Pas de formulaires qui disparaissent dans le vide, pas de pression pour vous engager. Juste une conversation sur ce que vous voulez, ce qui est réaliste et si travailler ensemble est le bon choix.",
  "prepareMsg": "Préparer mon premier message <span class='arr'>→</span>",
  "detailsHead": "Les coordonnées",
  "fastestReply": "Réponse la plus rapide",
  "detailsPending": "Coordonnées de la coach à venir",
  "detailsNote": "<b>Écrivez à Dahlia sur Snapchat : @pricilladegrant.</b> MOTI peut vous aider à rédiger votre premier message, prêt à copier-coller dans Snapchat.",
  "footBrandP": "Un entraînement personnel qui vous rejoint là où vous êtes — et vous aide à avancer vers la version la plus forte de vous-même.",
  "footExplore": "Explorer",
  "footStart": "Commencer",
  "backTop": "Retour en haut ↑",
  "footCopy": "THE / COACH — Entraînement personnel",
  "footTagline": "Vos objectifs · Votre rythme · Votre force",
  "offerAria": "Offre de bienvenue",
  "offerDismissAria": "Fermer l'offre",
  "offerEyebrow": "Offre de bienvenue",
  "offerText": "Une offre de bienvenue spéciale pour les nouveaux clients — demandez à Dahlia les détails du jour.",
  "offerExpired": "Cette fenêtre d'offre de bienvenue est terminée — écrivez à Dahlia sur Snapchat et demandez les offres actuelles.",
  "offerClaim": "Profitez de votre offre <span class='arr'>→</span>",
  "speechDefault": "Bonjour, je suis <b>MOTI</b> — je vous aide à trouver les mots pour votre premier message à la coach. Cela prend moins d'une minute.",
  "speechSelected": "<b>« {goal} »</b> — un excellent point de départ. Ajoutez tout ce que vous aimeriez que la coach sache, ou passez directement à la suite.",
  "speechStep2": "Presque terminé. Une ligne ou deux aide la coach à comprendre votre univers — mais <b>seulement si vous en avez envie</b>.",
  "speechStep3": "Voilà votre point de départ, prêt à envoyer. <b>Plus fort commence ici</b> — quand vous serez prêt.",
  "motiStart": "Commencez ici",
  "motiTitle": "À quoi aimeriez-vous<br/><span class='serif-i'>faire plus de place ?</span>",
  "motiSub": "Choisissez celle qui vous semble la plus proche. Il n'y a pas de mauvaise réponse — cela donne simplement un point de départ à la conversation.",
  "goalAria": "Votre objectif",
  "goal1t": "Développer ma force",
  "goal1s": "Vous sentir capable, à la salle et en dehors",
  "goal2t": "Bouger avec plus de confiance",
  "goal2s": "Faire confiance à votre corps au quotidien",
  "goal3t": "Trouver une routine plus régulière",
  "goal3s": "Un entraînement qui s'adapte à votre vraie vie",
  "goal4t": "Améliorer mes mouvements quotidiens",
  "goal4s": "Énergie, posture et aisance, au quotidien",
  "goal5t": "Perdre du poids",
  "goal5s": "Des habitudes durables, sans régimes drastiques",
  "goal6t": "Explorer le coaching personnel",
  "goal6s": "Pas encore sûr — et c'est très bien",
  "askEyebrow": "Demandez ce que vous voulez à MOTI",
  "tabGuided": "Étapes guidées",
  "tabAsk": "Demander à MOTI",
  "motiTabsAria": "Options MOTI",
  "askTitle": "Comment MOTI peut<br/><span class='serif-i'>vous aider ?</span>",
  "askSub": "Posez vos questions sur le coaching en ligne, les débuts ou le travail avec Dahlia.",
  "summaryOffer": "L'offre de bienvenue se termine dans {time} — mentionnez-la lorsque vous écrirez à Dahlia.",
  "chatPh": "Posez vos questions sur le coaching en ligne…",
  "askMotiAria": "Demander à MOTI",
  "askBtn": "Demander",
  "chatNote": "Les réponses du chat en direct sont générées par Google Gemini lorsqu'il est activé. Merci de ne pas partager de données de santé sensibles.",
  "typing": "MOTI est en train d'écrire…",
  "chatFallback": "Le chat en direct n'est pas encore activé — mais les étapes guidées fonctionnent à merveille. Touchez Étapes guidées et je préparerai votre premier message à Dahlia.",
  "continueBtn": "Continuer <span class='arr'>→</span>",
  "step2Eyebrow": "Encore une chose",
  "step2Title": "Quelque chose que la coach<br/><span class='serif-i'>devrait savoir ?</span>",
  "step2Sub": "Facultatif — une phrase ou deux sur votre expérience, votre emploi du temps ou ce qui vous a freiné jusqu'ici.",
  "qExp": "Expérience",
  "qDays": "Jours par semaine",
  "qEquip": "Équipement",
  "qTimeline": "Délai",
  "qLimit": "Limitations ou blessures (facultatif)",
  "qName": "Votre nom (facultatif)",
  "qContact": "Contact préféré (facultatif)",
  "selectPh": "Sélectionnez…",
  "optExp1": "Débutant complet",
  "optExp2": "Un peu d'expérience",
  "optExp3": "Je m'entraîne régulièrement",
  "optExp4": "Reprise après une pause",
  "optDays1": "2 jours",
  "optDays2": "3 jours",
  "optDays3": "4 jours",
  "optDays4": "5 jours et +",
  "optNotSure": "Pas encore sûr",
  "optEquip1": "Salle complète",
  "optEquip2": "Haltères à la maison",
  "optEquip3": "Poids du corps uniquement",
  "optTime1": "Commencer dès que possible",
  "optTime2": "Dans un mois",
  "optTime3": "Je me renseigne",
  "limitPh": "Ne pas répondre, c'est très bien aussi",
  "contactPh": "Snapchat, Instagram, e-mail…",
  "notePh": "Ex. : je m'entraînais il y a quelques années et je veux retrouver une routine compatible avec mon travail…",
  "seeStart": "Voir mon point de départ <span class='arr'>→</span>",
  "backBtn": "Retour",
  "step3Eyebrow": "Votre point de départ",
  "step3Title": "Prêt quand<br/><span class='serif-i'>vous l'êtes.</span>",
  "summaryEyebrow": "Votre premier message",
  "summaryNote": "Votre message reste en anglais pour que Dahlia puisse le lire.",
  "snapExplain": "Envoyez-le à Dahlia sur Snapchat <b>@pricilladegrant</b>. Snapchat ne prend pas en charge les messages préremplis, nous copierons donc d'abord votre message — collez-le simplement là-bas.",
  "snapBtn": "Copier et ouvrir Snapchat",
  "snapCopied": "Copié — collez-le dans Snapchat ✓",
  "copyBtn": "Copier mon message",
  "copied": "Copié ✓",
  "restartBtn": "Recommencer",
  "closeAria": "Fermer",
  "gIntro": "Salut, je suis MOTI 👋 Je vais te poser quelques questions rapides : touche simplement ce qui te correspond. Moins d’une minute, promis.",
  "gQGoal": "D’abord : pour quoi aimerais-tu avoir plus de place ?",
  "gQExp": "Quelle est ton expérience d’entraînement ?",
  "gQDays": "Combien de jours par semaine pourrais-tu t’entraîner, de façon réaliste ?",
  "gQEquip": "À quel équipement as-tu accès ?",
  "gQTimeline": "Quand aimerais-tu commencer ?",
  "gQLimit": "Quelque chose que Dahlia devrait savoir sur tes limites ou blessures ? Partage uniquement ce avec quoi tu es à l’aise.",
  "gQLimitNote": "Écris-le avec tes propres mots. Dahlia adapte l’entraînement aux conseils des professionnels — et pour une douleur ou une blessure, un médecin ou un kiné est la bonne personne.",
  "gQName": "Presque fini ! Comment Dahlia devrait-elle t’appeler ? (optionnel)",
  "gQContact": "Et le meilleur moyen pour Dahlia de te joindre ? (optionnel)",
  "gQNote": "Dernière question : autre chose que Dahlia devrait savoir ? (optionnel)",
  "gSkip": "Passer",
  "gSend": "Envoyer",
  "gNamePh": "Ton prénom",
  "gLimitNotePh": "Ex. : ancienne blessure au genou, validée par mon kiné…",
  "gNotePh": "Autre chose…",
  "gLimitNone": "Aucune",
  "gLimitPrivate": "Je préfère ne pas le dire",
  "gLimitAdd": "Ajouter une note",
  "optEquipBands": "Bandes de résistance",
  "gReactGoal": "Excellent choix 💪 Dahlia construit son coaching en ligne exactement autour de ça.",
  "gReactExp": "Parfait : ça aide Dahlia à calibrer ton programme au bon niveau.",
  "gReactDays": "Bien, c’est un rythme avec lequel on peut travailler 🎯",
  "gReactEquip": "Super, on peut faire beaucoup avec ça.",
  "gReactTimeline": "Génial — Dahlia va adorer l’apprendre !",
  "gReactLimitNone": "Bon à savoir, merci de me l’avoir dit.",
  "gReactLimitPrivate": "Bien sûr, aucun souci 🤝",
  "gReactLimitNote": "Merci pour le partage : Dahlia en tiendra compte.",
  "gReactName": "Ravi de te rencontrer{name} ! 😊",
  "gReactContact": "Parfait, c’est noté 📩",
  "gReactNote": "Compris, je lui transmettrai.",
  "gReactSkip": "Pas de souci, on peut passer celle-ci 👍",
  "gSummaryIntro": "C’est tout 🎉 J’ai préparé ton premier message pour Dahlia : jette un œil :",
  "gProgressAria": "Ta progression",
  "gChipsAria": "Choisis une réponse",
  "gGuidedTitle": "Trouvons ton point de départ",
  "teaserText": "Salut ! Je suis MOTI 👋 Besoin d’aide pour commencer ?",
  "teaserCloseAria": "Fermer le message de MOTI",
  "ctaStartMoti": "Commencer avec MOTI",
  "ctaSnapchat": "Snapchat",
  "motiAlt": "MOTI, ton assistante coaching bienveillante",
  "gSummaryIntroName": "C’est tout, {name} 🎉 J’ai préparé ton premier message pour Dahlia : jette un œil :",
  "gEncStart": "Tu vas y arriver 💪",
  "gEncHalf": "À mi-chemin !",
  "gEncAlmost": "Presque fini !",
  "gEncDone": "Tu l’as fait 🎉",
  "gQGender": "Petite question 😄 — qui doit vous guider ?",
  "gGenderFemale": "MOTI femme",
  "gGenderFemaleSub": "Chaleureuse, forte et motivante 💪",
  "gGenderMale": "MOTI homme",
  "gGenderMaleSub": "Calme, fort et motivant 💪",
  "gReactGender": "Parfait ! 😊 Je vous guide à partir d’ici.",
  "genderToggleAria": "Choisissez votre guide MOTI",
  "genderFemaleAria": "Guide MOTI femme",
  "genderMaleAria": "Guide MOTI homme",
  "leadBtn": "📩 Laisser votre question",
  "leadTitle": "Laissez votre question 📩",
  "leadIntro": "Je la transmettrai et nous vous répondrons. Juste votre nom, votre e-mail et votre question :",
  "leadName": "Votre nom",
  "leadNamePh": "Votre nom",
  "leadEmail": "Votre e-mail",
  "leadEmailPh": "vous@exemple.com",
  "leadQuestion": "Votre question",
  "leadQuestionPh": "Que souhaitez-vous savoir ?",
  "leadSend": "Envoyer ma question 🚀",
  "leadCancel": "Annuler",
  "leadPrivacy": "🔒 Vos coordonnées servent uniquement à répondre à votre question.",
  "leadInvalid": "Ajoutez votre nom, un e-mail valide et votre question 🙏",
  "leadSuccessWhats": "C’est fait ! 🎉 Votre question est prête dans WhatsApp — appuyez sur envoyer là-bas et nous vous répondrons.",
  "leadSuccessSnap": "C’est fait ! 🎉 J’ai copié votre question — collez-la dans Snapchat et nous vous répondrons."
 },
 "pt": {
  "docTitle": "THE / COACH — Treinamento pessoal",
  "metaDesc": "Um coaching que encontra você onde você está e ajuda você a avançar rumo à sua versão mais forte.",
  "brandTag": "TREINAMENTO PESSOAL",
  "brandAria": "THE COACH — início",
  "primaryAria": "Principal",
  "menuAria": "Menu",
  "navAbout": "Sobre",
  "navTraining": "Treinamento",
  "navMethod": "Método",
  "navStories": "Histórias",
  "navContact": "Contato",
  "letsTalk": "Vamos conversar",
  "themeDark": "Mudar para o modo escuro",
  "themeLight": "Mudar para o modo claro",
  "langAria": "Idioma",
  "menuOpen": "Abrir menu",
  "menuClose": "Fechar menu",
  "heroEyebrow": "Treinamento pessoal · Individual e online",
  "heroTitle": "Mais forte<span class='l2'>começa aqui<span class='dot'>.</span></span>",
  "heroSub": "Um coaching que encontra você onde você está e ajuda você a avançar rumo à sua versão mais forte.",
  "startJourney": "Comece sua jornada <span class='arr'>→</span>",
  "seeHow": "Veja como funciona",
  "meta1t": "Individual",
  "meta1s": "Cada sessão feita<br/>para você",
  "meta2t": "Força",
  "meta2s": "Progresso que você pode<br/>sentir e medir",
  "meta3t": "Online",
  "meta3s": "Um coaching que cabe<br/>na sua vida, em qualquer lugar",
  "heroBadgeT": "Seu ritmo. Sua força.",
  "heroBadgeS": "Nenhum caminho é igual ao outro.",
  "mq1": "Força",
  "mq2": "Confiança",
  "mq3": "Rotina",
  "mq4": "Movimento",
  "mq5": "Seu ritmo",
  "mq6": "Sua força",
  "altHero": "Treinadora em pé na academia segurando um cronômetro, pronta para uma sessão",
  "altAbout": "Retrato em close da treinadora sorrindo na academia",
  "altCard1": "Treinadora em uma sessão individual de consulta com uma cliente na academia",
  "altCard2": "Atleta fazendo levantamento terra com kettlebell em uma academia com clima intimista",
  "altCard3": "Cliente acompanhando uma sessão de coaching online no notebook em casa",
  "altMethod": "Atleta treinando com cordas navais em uma academia escura",
  "altStories": "Treinadora conversando sobre metas de treino com uma cliente durante uma sessão",
  "spinText": "Suas metas · Seu ritmo · Sua força · ",
  "aboutEyebrow": "Sobre a treinadora",
  "aboutH": "A força tem uma cara<br/>diferente em <span class='serif-i'>cada pessoa.</span>",
  "aboutP1": "O que quer que traga você até aqui — uma meta que você carrega há anos, uma rotina que escapou ou simplesmente a sensação de que chegou a hora — o trabalho começa <b>onde você realmente está</b>, não onde um programa supõe que você deveria estar.",
  "aboutP2": "Sua experiência, sua agenda e sua vida moldam o plano. O treino é construído para caber neles e ajustado conforme você fica mais forte, mais constante e mais confiante em como se movimenta.",
  "prin1t": "Encontrar você onde você está",
  "prin1s": "Primeiro, seu ponto de partida",
  "prin2t": "Evoluir no seu ritmo",
  "prin2s": "Progresso, não pressão",
  "prin3t": "Defina força do seu jeito",
  "prin3s": "Sua meta, seus termos",
  "aboutSign": "“Suas metas, seu ritmo.<br/>Sua própria definição de <em>forte.</em>”",
  "trainH": "Um coaching pensado.<br/><span class='serif-i'>Feito pessoal.</span>",
  "trainIntro": "Três formas de trabalharmos juntos — cada uma moldada às suas metas, à sua experiência e à vida na qual seu treino precisa caber.",
  "card1num": "01 / PRESENCIAL",
  "card1h": "Treinamento <span class='serif-i'>individual</span>",
  "card1p": "Sessões construídas totalmente para você — seu movimento, sua energia no dia e o próximo pequeno passo rumo à sua meta. Atenção total, feedback honesto, nada genérico.",
  "c1a": "Plano pessoal",
  "c1b": "Coaching de técnica",
  "c1c": "Seu ritmo",
  "askAbout": "Pergunte sobre isso <span class='arr'>→</span>",
  "card2num": "02 / FORÇA",
  "card2h": "Treinamento de <span class='serif-i'>força</span>",
  "card2p": "Um trabalho de força progressivo e bem pensado que constrói uma capacidade que você sente em todo lugar — na academia, no trabalho e na vida cotidiana. Mais forte, passo a passo.",
  "c2a": "Carga progressiva",
  "c2b": "Qualidade de movimento",
  "c2c": "Confiança",
  "card3num": "03 / ONLINE",
  "card3h": "Coaching <span class='serif-i'>online</span>",
  "card3p": "A mesma abordagem pessoal, onde quer que você esteja. Um plano que viaja com você, acompanhamentos que mantêm você no caminho e uma orientação que se adapta quando a vida muda.",
  "c3a": "Treine em qualquer lugar",
  "c3b": "Acompanhamentos regulares",
  "c3c": "Flexível",
  "methodCaption": "Uma prática que<br/><span class='serif-i'>cresce com você.</span>",
  "methodEyebrow": "O método",
  "methodH": "Progresso com<br/><span class='serif-i'>um propósito.</span>",
  "methodIntro": "Nada de treinos aleatórios nem de buscar a exaustão por si só. Um ciclo simples que se repete conforme você evolui — toque em cada etapa para ver como funciona.",
  "step1t": "Entender",
  "step1p": "Começamos com uma conversa de verdade: suas metas, seu histórico, o que já funcionou e o que não funcionou. Seu ponto de partida é a base do plano.",
  "step2t": "Construir",
  "step2p": "O treino é construído em torno da sua vida — o tempo que você tem, o equipamento ao seu alcance, a energia que você traz. Um plano que você realmente consegue manter.",
  "step3t": "Progredir",
  "step3p": "Conforme você se adapta, o trabalho evolui com você — um pouco mais de carga, um pouco mais de técnica, um pouco mais de confiança. Um progresso que dá para ver.",
  "step4t": "Refinar",
  "step4p": "As metas mudam, a vida muda. Revisamos, ajustamos e refinamos — para que a prática continue cabendo na pessoa que você está se tornando.",
  "storiesFig": "<b>Cada caminho é pessoal</b> Comece de onde começar, existe um caminho que cabe em você.",
  "storiesH": "Nenhum caminho<br/>é <span class='serif-i'>igual.</span>",
  "storiesP": "Algumas pessoas chegam prontas para perseguir uma grande meta. Outras só querem se movimentar sem duvidar de si mesmas. O coaching se adapta — escolha o ponto de partida que mais parece com você.",
  "pathsAria": "Pontos de partida",
  "pathBtn1": "Começando",
  "pathBtn2": "Voltando",
  "pathBtn3": "Subindo de nível",
  "path1t": "<span class='serif-i'>Começando</span>",
  "path1p": "Novo no treino, ou a academia nunca pareceu o seu lugar. Começamos pelo básico, construímos confiança em cada movimento e deixamos o embalo fazer o resto — sem experiência necessária, sem julgamentos, nunca.",
  "path2t": "<span class='serif-i'>Voltando</span>",
  "path2p": "A vida ficou corrida e a rotina escapou — acontece com todo mundo. Reconstruímos com constância a partir de onde você está agora, não de onde parou, para que o progresso pareça motivador, e não um castigo.",
  "path3t": "Subindo de <span class='serif-i'>nível</span>",
  "path3p": "Você já treina, mas estagnou, ou está perseguindo uma meta específica. Uma programação bem pensada, feedback honesto e pequenos ajustes que se acumulam em força que dá para medir.",
  "ctaH": "Abra espaço para<br/><span class='serif-i'>sua força.</span>",
  "ctaP": "Começa com uma conversa honesta sobre onde você está e onde gostaria de estar. Sem pressão, sem compromisso.",
  "ctaBtn": "Vamos começar uma conversa <span class='arr'>→</span>",
  "faqEyebrow": "Perguntas",
  "faqH": "Antes de<br/><span class='serif-i'>começarmos.</span>",
  "faqIntro": "O que as pessoas costumam perguntar primeiro. Mais alguma coisa em mente? O MOTI pode ajudar você a montar sua primeira mensagem.",
  "talkMoti": "Fale com o MOTI",
  "talkMotiArr": "Fale com o MOTI <span class='arr'>→</span>",
  "faq1q": "Para quem é o treinamento pessoal?",
  "faq1a": "Para qualquer pessoa que queira uma orientação feita para ela — seja iniciante no treino, voltando após uma pausa ou trabalhando rumo a uma meta específica. O coaching encontra você onde você está.",
  "faq2q": "Preciso de experiência prévia na academia?",
  "faq2a": "De jeito nenhum. Muita gente começa sem experiência em academia. Começamos pelo básico, construímos confiança em como você se movimenta e progredimos em um ritmo que faz sentido para você.",
  "faq3q": "Você oferece coaching online?",
  "faq3a": "Sim. O coaching online leva a mesma abordagem pessoal para onde quer que você treine — um plano construído em torno da sua vida, com acompanhamentos regulares e ajustes conforme você progride.",
  "faq4q": "Como eu começo?",
  "faq4a": "Com uma conversa. Diga ao MOTI para o que você gostaria de abrir mais espaço e use isso como início da sua primeira mensagem — ou entre em contato pelos dados abaixo, assim que forem publicados.",
  "faq5q": "Onde acontecem as sessões?",
  "faq5a": "Os locais das sessões são confirmados diretamente com a treinadora quando você entrar em contato, além da opção de treinar online de qualquer lugar.",
  "contactH": "Suas metas merecem<br/><span class='serif-i'>uma conversa de verdade.</span>",
  "contactP": "Nada de formulários que somem no vazio nem pressão para se comprometer. Só uma conversa sobre o que você quer, o que é realista e se treinar juntos é o caminho certo.",
  "prepareMsg": "Preparar minha primeira mensagem <span class='arr'>→</span>",
  "detailsHead": "Os detalhes",
  "fastestReply": "Resposta mais rápida",
  "detailsPending": "Dados da treinadora em breve",
  "detailsNote": "<b>Mande mensagem para a Dahlia no Snapchat: @pricilladegrant.</b> O MOTI pode ajudar você a montar sua primeira mensagem, pronta para copiar e colar no Snapchat.",
  "footBrandP": "Treinamento pessoal que encontra você onde você está — e ajuda você a avançar rumo à sua versão mais forte.",
  "footExplore": "Explorar",
  "footStart": "Começar",
  "backTop": "Voltar ao topo ↑",
  "footCopy": "THE / COACH — Treinamento pessoal",
  "footTagline": "Suas metas · Seu ritmo · Sua força",
  "offerAria": "Oferta de boas-vindas",
  "offerDismissAria": "Fechar oferta",
  "offerEyebrow": "Oferta de boas-vindas",
  "offerText": "Uma oferta especial de boas-vindas para novos clientes — pergunte à Dahlia os detalhes de hoje.",
  "offerExpired": "Esta janela de oferta de boas-vindas terminou — mande mensagem para a Dahlia no Snapchat e pergunte sobre as ofertas atuais.",
  "offerClaim": "Garanta sua oferta <span class='arr'>→</span>",
  "speechDefault": "Oi, eu sou o <b>MOTI</b> — ajudo você a encontrar as palavras para sua primeira mensagem à treinadora. Leva menos de um minuto.",
  "speechSelected": "<b>“{goal}”</b> — um ótimo ponto de partida. Adicione qualquer outra coisa que você queira que a treinadora saiba, ou siga em frente.",
  "speechStep2": "Quase lá. Uma linha ou duas ajuda a treinadora a entender seu mundo — mas <b>só se você quiser</b>.",
  "speechStep3": "Esse é seu ponto de partida, pronto para enviar. <b>Mais forte começa aqui</b> — quando você estiver pronto.",
  "motiStart": "Comece aqui",
  "motiTitle": "Para o que você gostaria<br/><span class='serif-i'>de abrir mais espaço?</span>",
  "motiSub": "Escolha a opção que parecer mais próxima. Não há resposta errada — ela só dá um ponto de partida para a conversa.",
  "goalAria": "Sua meta",
  "goal1t": "Ganhar força",
  "goal1s": "Sentir-se capaz, dentro e fora da academia",
  "goal2t": "Mover-me com mais confiança",
  "goal2s": "Confiar no seu corpo no movimento do dia a dia",
  "goal3t": "Encontrar uma rotina mais constante",
  "goal3s": "Um treino que cabe na sua vida real",
  "goal4t": "Melhorar o movimento do dia a dia",
  "goal4s": "Energia, postura e leveza, dia após dia",
  "goal5t": "Perder peso",
  "goal5s": "Hábitos sustentáveis, sem dietas radicais",
  "goal6t": "Explorar o coaching pessoal",
  "goal6s": "Ainda não tenho certeza — e tudo bem",
  "askEyebrow": "Pergunte qualquer coisa ao MOTI",
  "tabGuided": "Passos guiados",
  "tabAsk": "Perguntar ao MOTI",
  "motiTabsAria": "Opções do MOTI",
  "askTitle": "Como o MOTI pode<br/><span class='serif-i'>ajudar você?</span>",
  "askSub": "Pergunte sobre coaching on-line, como começar ou como é trabalhar com a Dahlia.",
  "summaryOffer": "A oferta de boas-vindas termina em {time} — mencione isso ao falar com a Dahlia.",
  "chatPh": "Pergunte sobre o coaching online…",
  "askMotiAria": "Perguntar ao MOTI",
  "askBtn": "Perguntar",
  "chatNote": "As respostas do chat ao vivo são geradas pelo Google Gemini quando ativado. Por favor, não compartilhe dados sensíveis de saúde.",
  "typing": "O MOTI está digitando…",
  "chatFallback": "O chat ao vivo ainda não está ativado — mas as etapas guiadas funcionam muito bem. Toque em Passos guiados e eu preparo sua primeira mensagem para a Dahlia.",
  "continueBtn": "Continuar <span class='arr'>→</span>",
  "step2Eyebrow": "Mais uma coisa",
  "step2Title": "Algo que a treinadora<br/><span class='serif-i'>deveria saber?</span>",
  "step2Sub": "Opcional — uma frase ou duas sobre sua experiência, sua agenda ou o que já segurou você antes.",
  "qExp": "Experiência",
  "qDays": "Dias por semana",
  "qEquip": "Equipamento",
  "qTimeline": "Prazo",
  "qLimit": "Limitações ou lesões (opcional)",
  "qName": "Seu nome (opcional)",
  "qContact": "Contato preferido (opcional)",
  "selectPh": "Selecione…",
  "optExp1": "Iniciante total",
  "optExp2": "Alguma experiência",
  "optExp3": "Treino regularmente",
  "optExp4": "Voltando após uma pausa",
  "optDays1": "2 dias",
  "optDays2": "3 dias",
  "optDays3": "4 dias",
  "optDays4": "5+ dias",
  "optNotSure": "Ainda não sei",
  "optEquip1": "Academia completa",
  "optEquip2": "Halteres em casa",
  "optEquip3": "Só peso corporal",
  "optTime1": "Começar o quanto antes",
  "optTime2": "Dentro de um mês",
  "optTime3": "Só estou explorando",
  "limitPh": "Prefiro não dizer também está tudo bem",
  "contactPh": "Snapchat, Instagram, e-mail…",
  "notePh": "Ex.: treinei há alguns anos e quero voltar a uma rotina que caiba no meu trabalho…",
  "seeStart": "Ver meu ponto de partida <span class='arr'>→</span>",
  "backBtn": "Voltar",
  "step3Eyebrow": "Seu ponto de partida",
  "step3Title": "Pronto quando<br/><span class='serif-i'>você estiver.</span>",
  "summaryEyebrow": "Sua primeira mensagem",
  "summaryNote": "Sua mensagem fica em inglês para que a Dahlia possa lê-la.",
  "snapExplain": "Envie para a Dahlia no Snapchat <b>@pricilladegrant</b>. O Snapchat não aceita mensagens pré-preenchidas, então copiaremos sua mensagem primeiro — é só colar lá.",
  "snapBtn": "Copiar e abrir o Snapchat",
  "snapCopied": "Copiado — cole no Snapchat ✓",
  "copyBtn": "Copiar minha mensagem",
  "copied": "Copiado ✓",
  "restartBtn": "Começar de novo",
  "closeAria": "Fechar",
  "gIntro": "Oi, eu sou o MOTI 👋 Vou fazer algumas perguntas rápidas: é só tocar no que combina com você. Menos de um minuto, prometo.",
  "gQGoal": "Primeiro: para o que você gostaria de ter mais espaço?",
  "gQExp": "Quanta experiência de treino você tem?",
  "gQDays": "Quantos dias por semana você conseguiria treinar de forma realista?",
  "gQEquip": "A quais equipamentos você tem acesso?",
  "gQTimeline": "Quando você gostaria de começar?",
  "gQLimit": "Algo que a Dahlia deva saber sobre limitações ou lesões? Compartilhe só o que for confortável para você.",
  "gQLimitNote": "Escreva com suas próprias palavras. A Dahlia adapta o treino à orientação profissional — e para dor ou lesões, o certo é procurar um médico ou fisioterapeuta.",
  "gQName": "Quase lá! Como a Dahlia deve te chamar? (opcional)",
  "gQContact": "E qual a melhor forma de a Dahlia falar com você? (opcional)",
  "gQNote": "Última: mais alguma coisa que a Dahlia deva saber? (opcional)",
  "gSkip": "Pular",
  "gSend": "Enviar",
  "gNamePh": "Seu nome",
  "gLimitNotePh": "Ex.: lesão antiga no joelho, liberada pelo meu fisio…",
  "gNotePh": "Mais alguma coisa…",
  "gLimitNone": "Nenhuma",
  "gLimitPrivate": "Prefiro não dizer",
  "gLimitAdd": "Adicionar uma nota",
  "optEquipBands": "Faixas de resistência",
  "gReactGoal": "Ótima escolha 💪 A Dahlia monta o coaching online exatamente em torno disso.",
  "gReactExp": "Perfeito: isso ajuda a Dahlia a ajustar seu plano no nível certo.",
  "gReactDays": "Boa, é um ritmo com o qual dá para trabalhar 🎯",
  "gReactEquip": "Ótimo, dá para fazer muita coisa com isso.",
  "gReactTimeline": "Que legal — a Dahlia vai adorar saber disso!",
  "gReactLimitNone": "Bom saber, obrigado por me contar.",
  "gReactLimitPrivate": "Claro, sem problema nenhum 🤝",
  "gReactLimitNote": "Obrigado por compartilhar: a Dahlia vai levar isso em conta.",
  "gReactName": "Prazer em te conhecer{name}! 😊",
  "gReactContact": "Perfeito, anotado 📩",
  "gReactNote": "Entendido, vou passar para ela.",
  "gReactSkip": "Sem problema, podemos pular essa 👍",
  "gSummaryIntro": "É isso 🎉 Preparei sua primeira mensagem para a Dahlia: dá uma olhada:",
  "gProgressAria": "Seu progresso",
  "gChipsAria": "Escolha uma resposta",
  "gGuidedTitle": "Vamos encontrar seu ponto de partida",
  "teaserText": "Oi! Eu sou o MOTI 👋 Quer ajuda para começar?",
  "teaserCloseAria": "Fechar a mensagem do MOTI",
  "ctaStartMoti": "Começar com o MOTI",
  "ctaSnapchat": "Snapchat",
  "motiAlt": "MOTI, sua assistente simpática de coaching",
  "gSummaryIntroName": "É isso, {name} 🎉 Preparei sua primeira mensagem para a Dahlia: dá uma olhada:",
  "gEncStart": "Você consegue 💪",
  "gEncHalf": "Na metade do caminho!",
  "gEncAlmost": "Quase lá!",
  "gEncDone": "Você conseguiu 🎉",
  "gQGender": "Rapidinho 😄 — quem você quer que te guie?",
  "gGenderFemale": "MOTI feminina",
  "gGenderFemaleSub": "Acolhedora, forte e motivadora 💪",
  "gGenderMale": "MOTI masculino",
  "gGenderMaleSub": "Calmo, forte e motivador 💪",
  "gReactGender": "Adorei! 😊 Eu te guio daqui em diante.",
  "genderToggleAria": "Escolha seu guia MOTI",
  "genderFemaleAria": "Guia MOTI feminina",
  "genderMaleAria": "Guia MOTI masculino",
  "leadBtn": "📩 Deixe sua pergunta",
  "leadTitle": "Deixe sua pergunta 📩",
  "leadIntro": "Vou repassar e responderemos para você. Só seu nome, e-mail e pergunta:",
  "leadName": "Seu nome",
  "leadNamePh": "Seu nome",
  "leadEmail": "Seu e-mail",
  "leadEmailPh": "voce@exemplo.com",
  "leadQuestion": "Sua pergunta",
  "leadQuestionPh": "O que você quer saber?",
  "leadSend": "Enviar minha pergunta 🚀",
  "leadCancel": "Cancelar",
  "leadPrivacy": "🔒 Seus dados são usados apenas para responder à sua pergunta.",
  "leadInvalid": "Adicione seu nome, um e-mail válido e sua pergunta 🙏",
  "leadSuccessWhats": "Pronto! 🎉 Sua pergunta está pronta no WhatsApp — é só apertar enviar lá e responderemos.",
  "leadSuccessSnap": "Pronto! 🎉 Copiei sua pergunta — cole no Snapchat e responderemos."
 }
};

(function(){
  "use strict";
  var LANGS = ["en","es","fr","pt"], LANG = "en";
  try{ var savedLang = localStorage.getItem("coach_lang");
    if(LANGS.indexOf(savedLang) >= 0) LANG = savedLang;
    else { var navLang = (navigator.language || "en").slice(0,2).toLowerCase();
      if(LANGS.indexOf(navLang) >= 0) LANG = navLang; }
  }catch(e){}
  function t(key){
    var s = (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || key;
    return typeof s === "string" ? s.split("pricilladegrant").join(CONFIG.snapchat) : s;
  }
  function offerDisplayText(){ return CONFIG.discountLabel || t("offerText"); }
  function applyContactConfig(){
    document.querySelectorAll('a[href*="snapchat.com/add/"]').forEach(function(a){
      a.href = CONFIG.snapchatUrl;
    });
    document.querySelectorAll(".detail-snap span").forEach(function(el){
      el.textContent = "@" + CONFIG.snapchat;
    });
  }
  var rerenderDynamic = null;
  function applyLang(lang){
    if(LANGS.indexOf(lang) < 0) lang = "en";
    LANG = lang;
    document.documentElement.lang = lang;
    try{ localStorage.setItem("coach_lang", lang); }catch(e){}
    document.title = t("docTitle");
    var md = document.querySelector('meta[name="description"]');
    if(md) md.setAttribute("content", t("metaDesc"));
    document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-html]").forEach(function(el){ el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function(el){ el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function(el){ el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    document.querySelectorAll("[data-i18n-alt]").forEach(function(el){ el.alt = t(el.dataset.i18nAlt); });
    document.querySelectorAll(".lang-switch button").forEach(function(b){
      var on = b.dataset.lang === lang;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
    });
    if(rerenderDynamic) rerenderDynamic();
  }
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("year").textContent = new Date().getFullYear();

  /* marquee content (duplicated for seamless loop) */
  function renderMarquee(){
    var half = [1,2,3,4,5,6].map(function(i){ return "<span>"+t("mq"+i)+"<i>✦</i></span>"; }).join("");
    document.getElementById("mq").innerHTML = half + half;
  }
  renderMarquee();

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
    burger.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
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
  var currentPath = 0;
  var panel = document.getElementById("pathPanel"),
      pTitle = document.getElementById("pathTitle"),
      pText = document.getElementById("pathText");
  function showPath(i){
    currentPath = i;
    pTitle.innerHTML = t("path"+(i+1)+"t"); pText.textContent = t("path"+(i+1)+"p");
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

  /* ---------- MOTI guide gender (female default, persisted) ---------- */
  var motiGender = "female";
  try{ if(localStorage.getItem("coach_moti_gender") === "male") motiGender = "male"; }catch(e){}
  function motiAvatarSrc(){ return motiGender === "male" ? "images/moti-male.jpg" : "images/moti.jpg"; }
  function setMotiGender(g, persist){
    motiGender = g === "male" ? "male" : "female";
    if(persist !== false){ try{ localStorage.setItem("coach_moti_gender", motiGender); }catch(e){} }
    document.querySelectorAll("img.moti-avatar-img, img.bubble-ava").forEach(function(img){
      img.src = motiAvatarSrc();
    });
    document.querySelectorAll("[data-moti-gender]").forEach(function(b){
      var on = b.dataset.motiGender === motiGender;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
    });
  }
  document.querySelectorAll("[data-moti-gender]").forEach(function(b){
    b.addEventListener("click", function(){ setMotiGender(b.dataset.motiGender); });
  });
  setMotiGender(motiGender, false);

  /* ---------- MOTI guided chat (one question at a time) ---------- */
  var goals = [
    {t:"Build strength", s:"Feel capable, in and out of the gym", p:"build strength"},
    {t:"Move with more confidence", s:"Trust your body in everyday movement", p:"move with more confidence"},
    {t:"Find a steadier routine", s:"Training that fits your real life", p:"find a steadier routine"},
    {t:"Improve everyday movement", s:"Energy, posture and ease, day to day", p:"improve my everyday movement"},
    {t:"Lose weight", s:"Sustainable habits, no crash diets", p:"lose weight"},
    {t:"Explore personal coaching", s:"Not sure yet — and that is fine", p:"explore personal coaching"}
  ];
  var overlay = document.getElementById("overlay"),
      speech = document.getElementById("motiSpeech"),
      gLog = document.getElementById("guidedLog"),
      gChips = document.getElementById("guidedChips"),
      gForm = document.getElementById("guidedForm"),
      gInput = document.getElementById("guidedInput"),
      gBackBtn = document.getElementById("guidedBack"),
      gSkipBtn = document.getElementById("guidedSkip"),
      gSummary = document.getElementById("guidedSummary"),
      gControls = document.getElementById("guidedControls"),
      selected = null, lastFocus = null;

  var gSteps = [
    {id:"gender", q:"gQGender", type:"chips", react:"gReactGender", required:true, options:[
      {k:"gGenderFemale", sub:"gGenderFemaleSub", en:"Female MOTI", val:"female", img:"images/moti.jpg"},
      {k:"gGenderMale", sub:"gGenderMaleSub", en:"Male MOTI", val:"male", img:"images/moti-male.jpg"}]},
    {id:"goal", q:"gQGoal", type:"chips", react:"gReactGoal", required:true,
     options: goals.map(function(g, i){
       return {k:"goal"+(i+1)+"t", sub:"goal"+(i+1)+"s", en:g.t, goal:true};
     })},
    {id:"experience", q:"gQExp", type:"chips", react:"gReactExp", options:[
      {k:"optExp1", en:"Complete beginner"},
      {k:"optExp2", en:"Some experience"},
      {k:"optExp3", en:"Training regularly"}]},
    {id:"days", q:"gQDays", type:"chips", react:"gReactDays", options:[
      {k:"optDays1", en:"2 days"}, {k:"optDays2", en:"3 days"},
      {k:"optDays3", en:"4 days"}, {k:"optDays4", en:"5+ days"}]},
    {id:"equipment", q:"gQEquip", type:"chips", react:"gReactEquip", options:[
      {k:"optEquip1", en:"Full gym"},
      {k:"optEquip2", en:"Dumbbells at home"},
      {k:"optEquipBands", en:"Resistance bands"},
      {k:"optEquip3", en:"Bodyweight only"}]},
    {id:"timeline", q:"gQTimeline", type:"chips", react:"gReactTimeline", options:[
      {k:"optTime1", en:"Start as soon as possible"},
      {k:"optTime2", en:"Within a month"},
      {k:"optTime3", en:"Just exploring"}]},
    {id:"limitations", q:"gQLimit", type:"chips", options:[
      {k:"gLimitNone", en:"None", val:"none", react:"gReactLimitNone"},
      {k:"gLimitPrivate", en:"Prefer not to say", val:"private", react:"gReactLimitPrivate"},
      {k:"gLimitAdd", en:"Add a note", val:"note", react:null}]},
    {id:"limitNote", q:"gQLimitNote", type:"text", react:"gReactLimitNote",
     ph:"gLimitNotePh", max:200, onlyIfNote:true},
    {id:"name", q:"gQName", type:"text", react:"gReactName",
     ph:"gNamePh", max:80, autocomplete:"name"},
    {id:"contact", q:"gQContact", type:"text", react:"gReactContact",
     ph:"contactPh", max:120},
    {id:"note", q:"gQNote", type:"text", react:"gReactNote",
     ph:"gNotePh", max:500}
  ];
  var gStarted = false, gDone = false, gBusy = false, gGen = 0,
      gIdx = 0, gAnswers = {}, gTrail = [], gPresetGoal = null;

  function gCurrent(){ return gSteps[gIdx]; }
  function gTotal(){
    var n = gSteps.filter(function(s){ return !s.onlyIfNote; }).length;
    if(gAnswers.limitations && gAnswers.limitations.val === "note") n++;
    return n;
  }
  function gProgress(){
    var pct = gDone ? 100 : Math.round(gTrail.length / gTotal() * 100);
    document.getElementById("guidedProgressBar").style.width = pct + "%";
    document.getElementById("guidedProgress").setAttribute("aria-valuenow", pct);
    var enc = document.getElementById("guidedEncourage");
    if(enc) enc.textContent = gDone ? t("gEncDone")
      : pct >= 70 ? t("gEncAlmost")
      : pct >= 40 ? t("gEncHalf") : t("gEncStart");
  }
  function gScroll(){
    requestAnimationFrame(function(){ gLog.scrollTop = gLog.scrollHeight; });
  }
  function gBubble(text, who, cls){
    var d = document.createElement("div");
    d.className = "bubble " + who + (cls ? " " + cls : "");
    d.textContent = text;
    if(who === "bot"){
      var row = document.createElement("div");
      row.className = "bubble-row";
      var img = document.createElement("img");
      img.className = "bubble-ava"; img.src = motiAvatarSrc();
      img.alt = ""; img.setAttribute("aria-hidden","true");
      row.appendChild(img); row.appendChild(d);
      gLog.appendChild(row);
    } else gLog.appendChild(d);
    gScroll();
    return d;
  }
  function gTyping(cb){
    var gen = gGen;
    var d = document.createElement("div");
    d.className = "bubble bot typing-bubble";
    d.setAttribute("aria-label", t("typing"));
    d.innerHTML = '<span class="tdots"><i></i><i></i><i></i></span>';
    var row = document.createElement("div");
    row.className = "bubble-row";
    var img = document.createElement("img");
    img.className = "bubble-ava"; img.src = motiAvatarSrc();
    img.alt = ""; img.setAttribute("aria-hidden","true");
    row.appendChild(img); row.appendChild(d);
    gLog.appendChild(row); gScroll();
    setTimeout(function(){
      row.remove();
      if(gen === gGen) cb();
    }, reduced ? 60 : 600);
  }
  function gReactText(entry){
    if(!entry.reactKey) return null;
    return t(entry.reactKey).replace("{name}",
      entry.nameVal ? ", " + entry.nameVal : "");
  }
  function gClearControls(){
    gChips.innerHTML = "";
    gForm.classList.add("hidden");
    gBackBtn.disabled = true; gSkipBtn.disabled = true;
  }
  function gRenderControls(){
    var step = gCurrent();
    gChips.innerHTML = "";
    gBackBtn.classList.toggle("hidden", gTrail.length === 0);
    gBackBtn.disabled = false;
    gSkipBtn.classList.toggle("hidden", !!step.required);
    gSkipBtn.disabled = false;
    if(step.type === "chips"){
      gForm.classList.add("hidden");
      var chipEmoji = {goal:["💪","🧘","📅","🚶","🔥","✨"],
        experience:["🌱","🌿","🏆"], days:["📅","📅","📅","🔥"],
        equipment:["🏋️","🏠","🎗️","🤸"], timeline:["🚀","🗓️","👀"],
        limitations:["✅","🤐","📝"]}[step.id] || [];
      step.options.forEach(function(opt, oi){
        var b = document.createElement("button");
        b.type = "button";
        b.className = "g-chip" + (opt.goal ? " goal" : "") + (opt.img ? " gender" : "");
        b.innerHTML = (opt.img
            ? '<img class="chip-ava" src="' + opt.img + '" alt="" aria-hidden="true" />'
            : (chipEmoji[oi] ? '<span class="chip-emoji" aria-hidden="true">' + chipEmoji[oi] + "</span> " : "")) +
          esc(t(opt.k)) +
          (opt.sub ? "<small>" + esc(t(opt.sub)) + "</small>" : "");
        b.addEventListener("click", function(){ gAnswer(opt); });
        gChips.appendChild(b);
      });
    } else {
      gForm.classList.remove("hidden");
      gInput.placeholder = t(step.ph);
      gInput.maxLength = step.max || 200;
      gInput.setAttribute("autocomplete", step.autocomplete || "off");
      gInput.setAttribute("aria-label", t(step.q));
      gInput.value = "";
      if(window.matchMedia("(pointer:fine)").matches)
        gInput.focus({preventScroll:true});
    }
    gProgress();
  }
  function gQuestionText(step){
    var e = {goal:"🎯 ",experience:"🌱 ",days:"📅 ",equipment:"🏋️ ",
      timeline:"⏰ ",limitations:"❤️ ",limitNote:"📝 ",name:"😊 ",
      contact:"📩 ",note:"💬 "}[step.id] || "";
    return e + t(step.q);
  }
  function gAsk(animate){
    if(gDone){ gFinish(false); return; }
    var step = gCurrent();
    gClearControls();
    if(animate){
      gBusy = true;
      gTyping(function(){
        gBusy = false;
        gBubble(gQuestionText(step), "bot");
        gRenderControls();
      });
    } else {
      gBubble(gQuestionText(step), "bot");
      gRenderControls();
    }
  }
  function gNextIdx(from){
    var i = from + 1;
    while(i < gSteps.length && gSteps[i].onlyIfNote &&
          !(gAnswers.limitations && gAnswers.limitations.val === "note" &&
            !gAnswers.limitNote)) i++;
    return i;
  }
  function gAnswer(opt){
    if(gBusy || gDone) return;
    var step = gCurrent();
    var ans = opt.skipped
      ? {skipped:true}
      : {en:opt.en || null, key:opt.k || null, val:opt.val || null,
         text:opt.text || null};
    gAnswers[step.id] = ans;
    if(step.id === "gender" && ans.val) setMotiGender(ans.val);
    if(step.id === "goal") selected = ans.en;
    var reactKey = ans.skipped ? "gReactSkip"
      : (opt.react !== undefined ? opt.react : step.react);
    var entry = {stepId:step.id, skipped:!!ans.skipped,
      displayKey:ans.key, displayText:ans.text,
      reactKey:reactKey,
      nameVal:(step.id === "name" && ans.text) ? ans.text : null};
    gTrail.push(entry);
    gBubble(ans.skipped ? t("gSkip")
      : (ans.key ? t(ans.key) : ans.text), "user",
      ans.skipped ? "skipped" : "");
    gClearControls(); gProgress();
    gBusy = true;
    var proceed = function(){
      if(step.id === "gender" && gPresetGoal){
        var pg = gPresetGoal; gPresetGoal = null;
        gIdx = gSteps.findIndex(function(s){ return s.id === "goal"; });
        var opt = gSteps[gIdx].options.find(function(o){ return o.en === pg; });
        if(opt){
          gBusy = true;
          gTyping(function(){
            gBusy = false;
            gBubble(gQuestionText(gSteps[gIdx]), "bot");
            setTimeout(function(){ gAnswer(opt); }, reduced ? 60 : 350);
          });
          return;
        }
      }
      gIdx = gNextIdx(gIdx);
      if(gIdx >= gSteps.length){ gFinish(true); }
      else gAsk(true);
    };
    var react = gReactText(entry);
    if(react){
      gTyping(function(){ gBubble(react, "bot"); proceed(); });
    } else proceed();
  }
  function gBack(){
    if(gBusy || gTrail.length === 0) return;
    var entry = gTrail.pop();
    delete gAnswers[entry.stepId];
    if(entry.stepId === "goal") selected = null;
    if(entry.stepId === "limitations") delete gAnswers.limitNote;
    gIdx = gSteps.findIndex(function(s){ return s.id === entry.stepId; });
    gDone = false;
    renderGuidedInstant();
  }
  gBackBtn.addEventListener("click", gBack);
  document.getElementById("guidedBackSummary").addEventListener("click", gBack);
  gSkipBtn.addEventListener("click", function(){ gAnswer({skipped:true}); });
  gForm.addEventListener("submit", function(e){
    e.preventDefault();
    var text = gInput.value.trim();
    if(!text){ gAnswer({skipped:true}); return; }
    gAnswer({text:text});
  });

  function gSummaryIntroText(){
    var n = gAnswers.name && gAnswers.name.text;
    return n ? t("gSummaryIntroName").replace("{name}", n)
             : t("gSummaryIntro");
  }
  function gConfetti(){
    if(reduced) return;
    var host = document.querySelector(".modal-main");
    if(!host) return;
    var box = document.createElement("div");
    box.className = "confetti"; box.setAttribute("aria-hidden","true");
    var colors = ["#c7502b","#eda27c","#f5f1ea","#a93f20","#e8dccb"];
    for(var i=0;i<42;i++){
      var piece = document.createElement("i");
      piece.style.left = (Math.random()*100) + "%";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random()*0.35) + "s";
      piece.style.animationDuration = (1.6 + Math.random()*1.1) + "s";
      piece.style.setProperty("--drift", (Math.random()*120-60) + "px");
      piece.style.setProperty("--spin", (Math.random()*540-270) + "deg");
      if(i % 3 === 0) piece.style.borderRadius = "50%";
      box.appendChild(piece);
    }
    host.appendChild(box);
    setTimeout(function(){ box.remove(); }, 3200);
  }
  function buildSummary(){
    var lines = [];
    function line(id, label, suffix){
      var a = gAnswers[id];
      if(a && !a.skipped && a.en) lines.push(label + a.en + (suffix || ""));
    }
    line("experience", "Experience: ");
    line("days", "Training days: ", " per week");
    line("equipment", "Equipment: ");
    line("timeline", "Timeline: ");
    var lim = gAnswers.limitations, limNote = gAnswers.limitNote;
    if(lim && lim.val === "none") lines.push("Limitations: None");
    if(limNote && !limNote.skipped && limNote.text)
      lines.push("Limitations: " + limNote.text);
    if(gAnswers.name && gAnswers.name.text)
      lines.push("Name: " + gAnswers.name.text);
    if(gAnswers.contact && gAnswers.contact.text)
      lines.push("Preferred contact: " + gAnswers.contact.text);
    if(gAnswers.note && gAnswers.note.text) lines.push(gAnswers.note.text);
    var goalObj = goals.find(function(g){ return g.t === selected; });
    var phrase = goalObj ? goalObj.p : "explore personal coaching";
    var msg = "Hi Dahlia! I would like to " + phrase + "." +
      (lines.length ? "\n" + lines.join("\n") : "") +
      "\nI would love to talk about whether coaching together is the right fit.";
    document.getElementById("summaryText").innerHTML =
      "Hi Dahlia! I would like to <span class=\"serif-i\">" + esc(phrase) + "</span>." +
      lines.map(function(l){ return "<br>" + esc(l); }).join("");
    var offerNote = document.getElementById("summaryOffer");
    var offerLeft = window.__offerLeft && window.__offerLeft();
    offerNote.dataset.on = offerLeft ? "1" : "";
    offerNote.textContent = offerLeft
      ? t("summaryOffer").replace("{time}", offerLeft) : "";
    document.getElementById("copyBtn").dataset.msg = msg;
  }
  function gFinish(animate){
    gDone = true; gBusy = false;
    speech.innerHTML = t("speechStep3");
    var show = function(){
      gBubble(gSummaryIntroText(), "bot");
      if(animate) gConfetti();
      buildSummary();
      gControls.classList.add("hidden");
      gSummary.classList.remove("hidden");
      gProgress(); gScroll();
    };
    if(animate){ gBusy = true; gTyping(function(){ gBusy = false; show(); }); }
    else show();
  }
  /* Rebuild the whole transcript instantly (Back / language switch). */
  function renderGuidedInstant(){
    if(!gStarted) return;
    gGen++; gBusy = false;
    gLog.innerHTML = "";
    gSummary.classList.add("hidden");
    gControls.classList.remove("hidden");
    gBubble(t("gIntro"), "bot");
    gTrail.forEach(function(entry){
      var step = gSteps.find(function(s){ return s.id === entry.stepId; });
      gBubble(gQuestionText(step), "bot");
      gBubble(entry.skipped ? t("gSkip")
        : (entry.displayKey ? t(entry.displayKey) : entry.displayText),
        "user", entry.skipped ? "skipped" : "");
      var react = gReactText(entry);
      if(react) gBubble(react, "bot");
    });
    if(gDone){
      gBubble(gSummaryIntroText(), "bot");
      buildSummary();
      gControls.classList.add("hidden");
      gSummary.classList.remove("hidden");
      gProgress(); gScroll();
    } else {
      gAsk(false);
    }
  }
  function startGuided(presetGoal){
    gGen++; gStarted = true; gDone = false; gBusy = false;
    gIdx = 0; gAnswers = {}; gTrail = []; selected = null; gPresetGoal = null;
    gLog.innerHTML = "";
    gSummary.classList.add("hidden");
    gControls.classList.remove("hidden");
    speech.innerHTML = t("speechDefault");
    gBubble(t("gIntro"), "bot");
    gProgress();
    gPresetGoal = presetGoal || null;
    gAsk(true);
  }
  document.getElementById("restartBtn").addEventListener("click", function(){
    startGuided(null);
  });
  document.getElementById("copyBtn").addEventListener("click", function(){
    var btn = this, msg = btn.dataset.msg || "";
    function done(){ btn.textContent = t("copied"); setTimeout(function(){ btn.textContent = t("copyBtn"); }, 2200); }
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

  var modalEl = document.querySelector(".modal"),
      modalMain = document.querySelector(".modal-main");
  function scrollDialogTop(){
    if(modalMain) modalMain.scrollTop = 0;
    if(modalEl) modalEl.scrollTop = 0;
    gScroll();
  }
  function showPanel(which){
    var ask = which === "ask";
    document.getElementById("motiGuided").classList.toggle("hidden", ask);
    document.getElementById("motiAsk").classList.toggle("hidden", !ask);
    [["tabGuided", !ask], ["tabAsk", ask]].forEach(function(pair){
      var b = document.getElementById(pair[0]);
      b.classList.toggle("on", pair[1]);
      b.setAttribute("aria-selected", pair[1]);
    });
    if(ask){
      scrollDialogTop();
      document.getElementById("chatInput").focus();
    } else gScroll();
  }
  document.getElementById("tabGuided").addEventListener("click", function(){ showPanel("guided"); });
  document.getElementById("tabAsk").addEventListener("click", function(){ showPanel("ask"); });
  /* keyboard-safe dialog height on phones: track visual viewport */
  function syncVvh(){
    var h = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
    document.documentElement.style.setProperty("--vvh", h + "px");
  }
  syncVvh();
  if(window.visualViewport){
    window.visualViewport.addEventListener("resize", syncVvh);
    window.visualViewport.addEventListener("scroll", syncVvh);
  }
  window.addEventListener("resize", syncVvh);
  window.addEventListener("orientationchange", syncVvh);
  function openMoti(goal){
    lastFocus = document.activeElement;
    showPanel("guided");
    overlay.classList.add("open");
    document.body.classList.add("moti-open");
    hideTeaser();
    overlay.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if(goal) startGuided(goal);
    else if(!gStarted) startGuided(null);
    else gScroll();
    document.getElementById("modalClose").focus();
  }
  function closeMoti(){
    overlay.classList.remove("open");
    document.body.classList.remove("moti-open");
    overlay.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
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


  /* ---------- theme toggle ---------- */
  var themeBtn = document.getElementById("themeToggle");
  function paintTheme(){
    var dark = document.documentElement.dataset.theme === "dark";
    themeBtn.setAttribute("aria-pressed", dark);
    themeBtn.setAttribute("aria-label", dark ? t("themeLight") : t("themeDark"));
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
  var offerExpired = false;
  document.getElementById("offerText").textContent = offerDisplayText();
  var deadline = null;
  try{
    deadline = +localStorage.getItem("coach_offer_deadline_v2") || null;
    if(!deadline){ deadline = Date.now() + CONFIG.offerHours*3600*1000; localStorage.setItem("coach_offer_deadline_v2", deadline); }
    if(localStorage.getItem("coach_offer_dismissed_v2") === "1") offerEl.classList.add("hidden");
  }catch(e){ deadline = Date.now() + CONFIG.offerHours*3600*1000; }
  function pad(n){ return (n<10?"0":"")+n; }
  function tickOffer(){
    var left = deadline - Date.now();
    var so = document.getElementById("summaryOffer");
    if(left <= 0){ offerExpired = true; offerClock.textContent = "00:00:00"; document.getElementById("offerText").textContent = t("offerExpired");
      if(so && so.dataset.on === "1"){ so.dataset.on = ""; so.textContent = ""; } return; }
    var h = Math.floor(left/3600000), m = Math.floor(left%3600000/60000), sec = Math.floor(left%60000/1000);
    offerClock.textContent = pad(h)+":"+pad(m)+":"+pad(sec);
    if(so && so.dataset.on === "1")
      so.textContent = t("summaryOffer").replace("{time}", offerClock.textContent);
    setTimeout(tickOffer, 1000);
  }
  tickOffer();
  document.getElementById("offerDismiss").addEventListener("click", function(){
    offerEl.classList.add("hidden");
    try{ localStorage.setItem("coach_offer_dismissed_v2","1"); }catch(e){}
  });
  /* Phones: offer auto-collapses to a slim pill after a few seconds so it
     stops covering content; tapping the pill expands it again. */
  var offerMiniTimer = null;
  function offerCollapse(){
    if(window.matchMedia("(max-width:640px)").matches &&
       !offerEl.classList.contains("hidden"))
      offerEl.classList.add("offer-mini");
  }
  function offerCollapseSoon(ms){
    clearTimeout(offerMiniTimer);
    offerMiniTimer = setTimeout(offerCollapse, ms);
  }
  offerCollapseSoon(5000);
  offerEl.addEventListener("click", function(e){
    if(!offerEl.classList.contains("offer-mini")) return;
    if(e.target.closest("#offerDismiss,.offer-cta")) return;
    offerEl.classList.remove("offer-mini");
    if(typeof hideTeaser === "function") hideTeaser();
    offerCollapseSoon(9000);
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
    if(who === "bot"){
      var row = document.createElement("div"); row.className = "bubble-row";
      var img = document.createElement("img");
      img.className = "bubble-ava"; img.src = motiAvatarSrc();
      img.alt = ""; img.setAttribute("aria-hidden","true");
      row.appendChild(img); row.appendChild(d);
      chatLog.appendChild(row);
      chatLog.scrollTop = chatLog.scrollHeight;
      return row;
    }
    chatLog.appendChild(d);
    chatLog.scrollTop = chatLog.scrollHeight;
    return d;
  }
  /* ----- unknown-question lead capture (never invent an answer) ----- */
  var leadForm = document.getElementById("leadForm"),
      leadName = document.getElementById("leadName"),
      leadEmail = document.getElementById("leadEmail"),
      leadQuestion = document.getElementById("leadQuestion"),
      leadError = document.getElementById("leadError"),
      lastQuestion = "";
  function showLeadForm(question){
    if(!leadForm) return;
    if(question) leadQuestion.value = question;
    leadError.textContent = "";
    chatLog.appendChild(leadForm); /* inline, inside the chat */
    leadForm.classList.remove("hidden");
    chatLog.scrollTop = chatLog.scrollHeight;
    if(window.matchMedia("(pointer:fine)").matches) leadName.focus({preventScroll:true});
  }
  function hideLeadForm(){ if(leadForm) leadForm.classList.add("hidden"); }
  document.getElementById("leadOpen").addEventListener("click", function(){
    showLeadForm(lastQuestion);
  });
  document.getElementById("leadCancel").addEventListener("click", hideLeadForm);
  leadForm.addEventListener("submit", function(e){
    e.preventDefault();
    var name = leadName.value.trim(), email = leadEmail.value.trim(),
        question = leadQuestion.value.trim();
    if(!name || !question || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){
      leadError.textContent = t("leadInvalid");
      return;
    }
    var msg = "New question from THE / COACH website\nName: " + name +
      "\nEmail: " + email + "\nQuestion: " + question;
    var digits = CONFIG.whatsappDigits || "";
    hideLeadForm();
    if(digits.length >= 7 && !/^(\d)\1+$/.test(digits)){
      window.open("https://wa.me/" + digits + "?text=" + encodeURIComponent(msg),
        "_blank", "noopener");
      bubble(t("leadSuccessWhats"), "bot");
    } else {
      var openSnap = function(){
        window.open(CONFIG.snapchatUrl, "_blank", "noopener");
        bubble(t("leadSuccessSnap"), "bot");
      };
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(msg).then(openSnap).catch(openSnap);
      } else openSnap();
    }
  });
  chatForm.addEventListener("submit", function(e){
    e.preventDefault();
    var text = chatInput.value.trim(); if(!text) return;
    chatInput.value = ""; bubble(text, "user");
    lastQuestion = text;
    chatHistory.push({role:"user", content:text});
    var typing = bubble(t("typing"), "bot");
    fetch("/api/chat", {method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({messages: chatHistory.slice(-12)})})
      .then(function(r){ return r.json().then(function(d){ return {ok:r.ok, d:d}; }); })
      .then(function(res){
        typing.remove();
        if(res.ok && res.d && res.d.reply){
          var reply = String(res.d.reply);
          var askLead = reply.indexOf("[[ASK_LEAD]]") >= 0;
          var clean = reply.split("[[ASK_LEAD]]").join("")
            .replace(/\n{3,}/g, "\n\n").trim();
          if(clean) bubble(clean, "bot");
          chatHistory.push({role:"assistant", content:clean || reply});
          if(askLead) showLeadForm(text);
        } else {
          bubble(t("chatFallback"), "bot");
        }
      })
      .catch(function(){
        typing.remove();
        bubble(t("chatFallback"), "bot");
      });
  });

  /* ---------- Snapchat send ---------- */
  document.getElementById("snapBtn").addEventListener("click", function(){
    var btn = this, msg = document.getElementById("copyBtn").dataset.msg || "";
    function open(){ window.open(CONFIG.snapchatUrl, "_blank", "noopener"); }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(msg).then(function(){
        btn.textContent = t("snapCopied"); open();
        setTimeout(function(){ btn.textContent = t("snapBtn"); }, 3000);
      }).catch(open);
    } else open();
  });

  /* ---------- MOTI teaser bubble (once per session) ---------- */
  var teaser = document.getElementById("motiTeaser");
  function hideTeaser(){ if(teaser) teaser.classList.add("hidden"); document.body.classList.remove("teaser-on"); }
  function markTeaserSeen(){
    try{ sessionStorage.setItem("coach_teaser_seen","1"); }catch(e){}
  }
  if(teaser){
    var teaserSeen = false;
    try{ teaserSeen = sessionStorage.getItem("coach_teaser_seen") === "1"; }catch(e){}
    if(!teaserSeen){
      setTimeout(function(){
        if(!document.body.classList.contains("moti-open")){
          teaser.classList.remove("hidden");
          document.body.classList.add("teaser-on");
          markTeaserSeen();
        }
      }, 6000);
    }
    document.getElementById("teaserClose").addEventListener("click", function(e){
      e.stopPropagation(); hideTeaser(); markTeaserSeen();
    });
    teaser.addEventListener("click", function(){
      hideTeaser(); markTeaserSeen(); openMoti(null);
    });
    teaser.addEventListener("keydown", function(e){
      if(e.key === "Enter" || e.key === " "){
        e.preventDefault(); hideTeaser(); markTeaserSeen(); openMoti(null);
      }
    });
  }

  /* ---------- language switcher ---------- */
  rerenderDynamic = function(){
    applyContactConfig();
    renderMarquee();
    showPath(currentPath);
    paintTheme();
    burger.setAttribute("aria-label",
      menu.classList.contains("open") ? t("menuClose") : t("menuOpen"));
    document.getElementById("offerText").textContent =
      offerExpired ? t("offerExpired") : offerDisplayText();
    document.getElementById("copyBtn").textContent = t("copyBtn");
    document.getElementById("snapBtn").textContent = t("snapBtn");
    speech.innerHTML = gDone ? t("speechStep3") : t("speechDefault");
    renderGuidedInstant();
  };
  document.querySelectorAll(".lang-switch button").forEach(function(b){
    b.addEventListener("click", function(){ applyLang(b.dataset.lang); });
  });
  applyLang(LANG);
})();
