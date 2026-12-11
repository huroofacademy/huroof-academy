/* ============================================================
   مجيب — مساعد أكاديمية حروف الدولية
   يعمل بالكامل في المتصفح: مفيش سيرفر، مفيش API، مفيش أي اتصال خارجي.
   كل الإجابات مأخوذة من محتوى الموقع نفسه.
   ============================================================ */
(function () {
  "use strict";

  var I = window.HUROOF_I18N;
  var WA_PHONE = "201004566441";
  var lang = function () { return (I && I.lang === "en") ? "en" : "ar"; };
  function waUrl(msg) { return "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(msg); }
  var WA_MSG = {
    ar: "السلام عليكم، كنت بتكلم مع مجيب على الموقع وعايز أعرف تفاصيل الدبلومة الشاملة",
    en: "Hello, I was chatting with Mujeeb on the website and I would like the details of the Comprehensive Diploma."
  };

  /* ---------- المعرفة: كل إجابة مبنية على نص الموقع ---------- */
  var KB = [
    {
      id: "diploma",
      k: ["الدبلومة", "دبلومة", "الدبلومه", "البرنامج", "diploma", "program", "programme", "what is"],
      a: {
        ar: "الدبلومة الشاملة هي البرنامج الأساسي لأكاديمية حروف الدولية: بتأهّل معلمي ومعلمات القرآن الكريم من البداية لحد ما يكونوا قادرين يشتغلوا أونلاين مع طلاب من كل العالم.\n\nبتشمل 9 دورات + ورشتين + تدريب عملي مكثف + متابعة فردية، ومدتها من 2.5 لـ 3 شهور.",
        en: "The Comprehensive Diploma is the core programme of Huroof International Academy: it takes Quran teachers from the very beginning to the point where they can teach online with students anywhere in the world.\n\nIt includes 9 courses + 2 workshops + intensive hands-on training + one-to-one follow-up, and runs 2.5 to 3 months."
      }
    },
    {
      id: "courses",
      k: ["الدورات", "دورات", "المحتوى", "محتوى", "المنهج", "مواد", "الكورسات", "ورش", "ورشتين", "ورشة", "ورشه", "courses", "course", "content", "curriculum", "syllabus", "modules", "workshop", "workshops"],
      a: {
        ar: "محتوى الدبلومة 9 دورات متدرجة + ورشتين:\n1) القرآن الكريم\n2) نور البيان كاملة\n3) الفواصل بالإنجليزي\n4) التجويد بالإنجليزي كاملة\n5) تصميم الألعاب التعليمية التفاعلية\n6) اللغة العربية للناطقين بغيرها\n7) إدارة الحصة بالإنجليزي\n8) الدراسات الإسلامية بالإنجليزية\n9) ورشة تصميم احترافي (Canva)\n+ ورشة Preply وورشة الإنفوجرافيك والبروفايل.\n\nتقدر تقرأ تفاصيل كل دورة بالترتيب في قسم «محتوى الدبلومة» في الصفحة.",
        en: "The diploma has 9 courses in sequence + 2 workshops:\n1) The Holy Quran\n2) Complete Noor al-Bayan\n3) Fawasil in English\n4) Complete Tajweed in English\n5) Designing interactive educational games\n6) Arabic for non-native speakers\n7) Class management in English\n8) Islamic Studies in English\n9) Professional design workshop (Canva)\n+ the Preply workshop and the infographic and profile workshop.\n\nYou can read each course in order in the «Diploma content» section of the page."
      }
    },
    {
      id: "duration",
      k: ["المدة", "مدة", "كام شهر", "شهور", "قد ايه", "طويلة", "duration", "how long", "months", "weeks"],
      a: {
        ar: "مدة الدبلومة من 2.5 لـ 3 شهور، ومعاها متابعة فردية وتدريب عملي.",
        en: "The diploma runs 2.5 to 3 months, including one-to-one follow-up and hands-on training."
      }
    },
    {
      id: "online",
      k: ["اونلاين", "أونلاين", "online", "زووم", "zoom", "حضوري", "التسجيل", "مسجل", "مسجلة", "recorded", "recording", "attendance", "in person"],
      a: {
        ar: "الدراسة أونلاين بالكامل، والمحاضرات بتتسجل في جروب الدفعة، فلو فاتك أي حصة تقدر ترجع لها في أي وقت.",
        en: "The study is fully online, and every lecture is recorded in the cohort group, so you can go back to any class you missed at any time."
      }
    },
    {
      id: "certificate",
      k: ["الشهادة", "شهادة", "معتمدة", "معتمد", "الازهر", "أزهر", "certificate", "accredited", "accreditation", "azhar"],
      a: {
        ar: "بعد إنهاء الدبلومة بتاخد شهادة إتمام من الأكاديمية، معتمدة من وحدة الترجمة والتدريب (TTU) – كلية اللغات والترجمة، جامعة الأزهر.",
        en: "Once you finish the diploma you receive a certificate of completion issued by the academy, accredited by the Translation & Training Unit (TTU), Faculty of Languages and Translation, Al-Azhar University."
      }
    },
    {
      id: "fees",
      k: ["الرسوم", "رسوم", "السعر", "سعر", "التكلفة", "تكلفة", "كام", "الدفع", "دفع", "تقسيط", "اقساط", "انستاباي", "فودافون", "fees", "fee", "price", "cost", "pay", "payment", "instalment", "installment", "how much"],
      a: {
        ar: "الرسوم بتتحدد وقت التواصل حسب العرض الحالي. الدفع عبر إنستاباي أو فودافون كاش، والتقسيط متاح.\n\nكلّمنا واتساب ونبعتلك التفاصيل كاملة.",
        en: "Fees are set when you get in touch, based on the current offer. Payment is by InstaPay or Vodafone Cash, and instalments are available.\n\nMessage us on WhatsApp and we will send you the full details."
      }
    },
    {
      id: "enrol",
      k: ["اشترك", "أشترك", "الاشتراك", "اسجل", "أسجل", "التسجيل", "ابدأ", "أبدأ", "خطوات", "enrol", "enroll", "register", "join", "sign up", "steps", "how do i start"],
      a: {
        ar: "خطوات الاشتراك 3 خطوات:\n1) كلّمنا واتساب على 01004566441 وقول «عايز أشترك في الدبلومة الشاملة».\n2) نبعتلك الرسوم الحالية، والدفع إنستاباي أو فودافون كاش والتقسيط متاح.\n3) تبدأ الدراسة أونلاين، وكل محاضرة بتتسجل في جروب الدفعة.",
        en: "Enrolment is 3 steps:\n1) Message us on WhatsApp at 01004566441 and say: I want to join the Comprehensive Diploma.\n2) We send you the current fees; payment by InstaPay or Vodafone Cash, and instalments are available.\n3) You start studying online, and every lecture is recorded in the cohort group."
      }
    },
    {
      id: "beginner",
      k: ["مبتدئ", "مبتدئة", "من الصفر", "الصفر", "خبرة", "خبره", "تجربة سابقة", "beginner", "a beginner", "from scratch", "no experience", "start from zero"],
      a: {
        ar: "أيوه، الدبلومة تنفع للمبتدئ: بتبدأ من الأساسيات — تلاوة صحيحة، نور البيان، وأساسيات التجويد — وبعدها تدخل في إدارة الحصة والتعامل مع الطالب الأجنبي.",
        en: "Yes, the diploma suits a complete beginner: it starts from the basics — correct recitation, Noor al-Bayan and the foundations of Tajweed — then moves on to running a class and working with non-Arab students."
      }
    },
    {
      id: "who",
      k: ["لمين", "لمن", "تنفع لمين", "مين يقدر", "شروط", "المتطلبات", "who is it for", "who can", "requirements", "eligibility", "suitable"],
      a: {
        ar: "الدبلومة موجهة لمعلمي ومعلمات القرآن الكريم اللي عايزين يعلّموا غير الناطقين بالعربية، ولأي حد عايز يبدأ شغل أونلاين في تعليم القرآن والعربية. مش مطلوب خبرة تدريس سابقة.",
        en: "The diploma is for male and female Quran teachers who want to teach non-Arabic speakers, and for anyone who wants to start working online teaching Quran and Arabic. No previous teaching experience is required."
      }
    },
    {
      id: "founder",
      k: ["المؤسس", "المؤسسة", "بهاء", "دكتور", "founder", "bahaa", "who runs", "owner"],
      a: {
        ar: "المؤسس هو د. بهاء الدين محمد — معلم القرآن الكريم والتجويد للناطقين بغير العربية، حاصل على إجازة في روايتي شعبة وحفص، وبيدرّس القرآن والتجويد لغير الناطقين بالعربية منذ 2011.",
        en: "The founder is Dr. Bahaa El-Din Mohammed — a teacher of the Quran and Tajweed for non-Arabic speakers, holder of an ijaza in the Shu'ba and Hafs readings, teaching Quran and Tajweed to non-native speakers since 2011."
      }
    },
    {
      id: "contact",
      k: ["التواصل", "تواصل", "واتساب", "واتس", "الرقم", "رقمكم", "رقمك", "رقمي", "ايميل", "الإيميل", "فيسبوك", "contact", "whatsapp", "phone", "number", "email", "facebook", "reach"],
      a: {
        ar: "تقدر تتواصل معانا عن طريق:\n• واتساب: 01004566441\n• الإيميل: huroofacademy2024@gmail.com\n• صفحة الأكاديمية على فيسبوك (اللينك في قسم «تواصل معانا» في الصفحة).",
        en: "You can reach us through:\n• WhatsApp: 01004566441\n• Email: huroofacademy2024@gmail.com\n• The academy's Facebook page (linked in the «Contact us» section of the page)."
      }
    },
    {
      id: "work",
      k: ["شغل", "عمل", "وظيفة", "فرص", "راتب", "بعد التخرج", "work", "job", "jobs", "opportunities", "income", "freelance", "salary"],
      a: {
        ar: "الدبلومة بتعلّمك العمل الحر وإزاي تجيب طلابك، وفيها تدريب على إدارة الحصص أونلاين. وفرص العمل بتتاح من خلال الأكاديمية بعد التخرج حسب احتياجها.",
        en: "The diploma teaches you freelance work and how to bring your own students, with training on running classes online. Work opportunities are offered through the academy after graduation, as the academy needs them."
      }
    },
    {
      id: "training",
      k: ["تدريب", "متابعة", "المميزات", "مميزات", "features", "training", "follow-up", "support", "practice"],
      a: {
        ar: "من مميزات الدبلومة: تدريب عملي شامل ومكثف، متابعة فردية مع كل متدرب، تدريب على إدارة الحصة أونلاين، تدريب على إدارة أكاديميتك أو فريقك، ورشة إنفوجرافيك وبروفايل احترافي، وورشة Preply.",
        en: "What the diploma includes: intensive hands-on training, one-to-one follow-up with every trainee, training on running a class online, training on running your own academy or team, the infographic and professional profile workshop, and the Preply workshop."
      }
    },
    {
      id: "about",
      k: ["الاكاديمية", "الأكاديمية", "عن الاكاديمية", "academy", "about", "who are you", "huroof", "حروف"],
      a: {
        ar: "أكاديمية حروف الدولية للقرآن الكريم أكاديمية متخصصة في تأهيل وتدريب المعلمين والمعلمات لتعليم القرآن الكريم والتجويد ونور البيان والدراسات الإسلامية للناطقين بغير العربية، والدبلومة الشاملة هي برنامجها الأساسي.",
        en: "Huroof International Academy for the Holy Quran specialises in qualifying and training teachers to teach the Quran, Tajweed, Noor al-Bayan and Islamic Studies to non-Arabic speakers. The Comprehensive Diploma is its core programme."
      }
    }
  ];

  var CHIPS = ["diploma", "courses", "duration", "certificate", "fees", "enrol"];

  var TXT = {
    ar: {
      name: "مجيب",
      role: "مساعد أكاديمية حروف",
      open: "افتح محادثة مع مجيب",
      close: "إغلاق المحادثة",
      launcher: "مجيب",
      placeholder: "اكتب سؤالك هنا…",
      send: "إرسال",
      foot: "مجيب بيرد على أسئلة الأكاديمية والدبلومة فقط.",
      greet: "أهلًا بيك في أكاديمية حروف\nأنا مجيب، مساعد الأكاديمية. أقدر أجاوبك عن الدبلومة الشاملة: محتواها، مدتها، الشهادة، الاشتراك، والتواصل.\n\nتحب نبدأ بإيه؟",
      thanks: "العفو، لو عندك أي سؤال تاني عن الدبلومة أنا موجود.",
      oos: "أنا مجيب، مساعد أكاديمية حروف — بساعد في أسئلة الأكاديمية والدبلومة الشاملة (المحتوى، المدة، الشهادة، الاشتراك، والتواصل).\n\nالأسئلة الدينية والفتاوى مش من اختصاصي، ومش هفتي فيها. لو محتاج تسأل عن الأكاديمية، كلّمنا واتساب.",
      fallback: "السؤال ده مش واضح ليّا أو مش عندي إجابته في معلومات الأكاديمية، ومش هخمّن.\n\nتقدر تسألني عن: محتوى الدبلومة، مدتها، الشهادة، الرسوم، أو خطوات الاشتراك — أو كلّمنا واتساب وحد من الفريق يرد عليك.",
      waBtn: "كلّمنا واتساب",
      chips: { diploma: "إيه الدبلومة؟", courses: "الدورات", duration: "المدة", certificate: "الشهادة", fees: "الرسوم", enrol: "إزاي أشترك؟" }
    },
    en: {
      name: "Mujeeb",
      role: "Huroof Academy assistant",
      open: "Open a chat with Mujeeb",
      close: "Close the chat",
      launcher: "Mujeeb",
      placeholder: "Type your question…",
      send: "Send",
      foot: "Mujeeb answers questions about the academy and the diploma only.",
      greet: "Welcome to Huroof Academy\nI'm Mujeeb, the academy's assistant. I can answer your questions about the Comprehensive Diploma: its content, duration, certificate, enrolment and contact.\n\nWhat would you like to start with?",
      thanks: "You're welcome. If you have any other question about the diploma, I'm here.",
      oos: "I'm Mujeeb, the Huroof Academy assistant — I help with questions about the academy and the Comprehensive Diploma (content, duration, certificate, enrolment and contact).\n\nReligious rulings and fatwa questions are outside what I do, and I won't give a ruling. For anything about the academy, message us on WhatsApp.",
      fallback: "I'm not sure I understood that, and I don't have the answer in the academy's information — I won't guess.\n\nYou can ask me about: the diploma content, its duration, the certificate, the fees, or how to enrol — or message us on WhatsApp and a team member will reply.",
      waBtn: "Message us on WhatsApp",
      chips: { diploma: "What's the diploma?", courses: "The courses", duration: "Duration", certificate: "Certificate", fees: "Fees", enrol: "How do I enrol?" }
    }
  };

  /* ---------- تطبيع النص العربي/الإنجليزي ---------- */
  function norm(s) {
    return (s || "").toString().toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[^\w\u0600-\u06FF\s]/g, " ")
      .replace(/\s+/g, " ").trim();
  }

  function scoreText(t, item) {
    var s = 0;
    item.k.forEach(function (kw) {
      var k = norm(kw);
      if (!k) return;
      if (t.indexOf(k) > -1) s += (k.length >= 3 ? 2 : 1);
    });
    return s;
  }

  function matchIntent(text) {
    var t = norm(text), best = null, bestScore = 0;
    KB.forEach(function (item) {
      var sc = scoreText(t, item);
      if (sc > bestScore) { bestScore = sc; best = item; }
    });
    return { item: bestScore >= 2 ? best : null, score: bestScore };
  }

  var GREET = /^(السلام|سلام|اهلا|مرحبا|هلا|هاي|hi|hello|hey|good (morning|evening|afternoon))/;
  var THANKS = /(شكرا|شكرًا|تسلم|تسلمي|thanks|thank you|thx)/;
  var FATWA = /(فتوي|فتوى|حكم شرعي|ما حكم|هل يجوز|يجوز لي|حرام|حلال|كفاره|كفارة|زكاه|زكاة|صيام|صلاه|صلاة|دعاء|رقيه|رقية|طلاق|ميراث|fatwa|haram|halal|islamic ruling|religious ruling|permissible|is it a sin|zakat|inheritance)/;

  var WA_AFTER = { fallback: 1, oos: 1, fees: 1, contact: 1, enrol: 1, certificate: 1 };

  /* ---------- أيقونة مجيب: شخص لابس سماعة ---------- */
  var AVATAR =
    '<svg class="mj-av-svg" viewBox="0 0 48 48" fill="currentColor" stroke="none" aria-hidden="true" focusable="false">' +
      '<path d="M12.2 45.6c0-6.7 5.4-10.7 11.8-10.7s11.8 4 11.8 10.7z"/>' +
      '<circle cx="24" cy="22.6" r="6.4"/>' +
      '<g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">' +
        '<path d="M14.8 24.2v-3.1a9.2 9.2 0 0 1 18.4 0v3.1"/>' +
        '<path d="M33.2 25.6c0 3-2.1 4.8-4.8 5.2"/>' +
      '</g>' +
      '<circle cx="28" cy="31.2" r="1.9"/>' +
      '<g fill="#0B3F49"><circle cx="14.8" cy="23.6" r="3.3"/><circle cx="33.2" cy="23.6" r="3.3"/></g>' +
      '<g fill="currentColor"><circle cx="14.8" cy="23.6" r="2.1"/><circle cx="33.2" cy="23.6" r="2.1"/></g>' +
    '</svg>';

  /* ---------- الحالة ---------- */
  var store = [];          // {role:"user", text} | {role:"bot", id, wa}
  var els = {};
  var typingEl = null;
  var isOpen = false;

  function T() { return TXT[lang()]; }

  function textFor(id) {
    var t = T();
    if (t[id]) return t[id];
    for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i].a[lang()];
    return t.fallback;
  }

  /* ---------- بناء الواجهة ---------- */
  function mk(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function build() {
    els.root = mk("div", "mj-root");

    els.launcher = mk("button", "mj-launcher",
      '<span class="mj-l-av" aria-hidden="true">' + AVATAR + '</span><span class="mj-l-tx"></span><span class="mj-dot" aria-hidden="true"></span>');
    els.launcher.type = "button";
    els.launcher.setAttribute("aria-expanded", "false");
    els.launcher.setAttribute("aria-controls", "mjPanel");

    els.panel = mk("section", "mj-panel");
    els.panel.id = "mjPanel";
    els.panel.hidden = true;
    els.panel.setAttribute("role", "dialog");
    els.panel.setAttribute("aria-modal", "false");
    els.panel.setAttribute("aria-labelledby", "mjTitle");
    els.panel.innerHTML =
      '<header class="mj-head">' +
        '<span class="mj-head-av" aria-hidden="true">' + AVATAR + '</span>' +
        '<div class="mj-head-t"><strong id="mjTitle"></strong><span class="mj-sub"></span></div>' +
        '<button type="button" class="mj-close" aria-label="">✕</button>' +
      '</header>' +
      '<div class="mj-log" role="log" aria-live="polite" aria-relevant="additions"></div>' +
      '<div class="mj-chips"></div>' +
      '<form class="mj-form" novalidate>' +
        '<input class="mj-input" type="text" autocomplete="off" enterkeyhint="send">' +
        '<button class="mj-send" type="submit" aria-label="">' +
          '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>' +
        '</button>' +
      '</form>' +
      '<p class="mj-foot"></p>';

    els.root.appendChild(els.launcher);
    els.root.appendChild(els.panel);
    document.body.appendChild(els.root);

    els.log = els.panel.querySelector(".mj-log");
    els.chips = els.panel.querySelector(".mj-chips");
    els.form = els.panel.querySelector(".mj-form");
    els.input = els.panel.querySelector(".mj-input");
    els.send = els.panel.querySelector(".mj-send");
    els.close = els.panel.querySelector(".mj-close");
    els.foot = els.panel.querySelector(".mj-foot");
  }

  function syncLabels() {
    var t = T();
    els.launcher.setAttribute("aria-label", t.open);
    els.launcher.setAttribute("title", t.open);
    els.launcher.querySelector(".mj-l-tx").textContent = t.launcher;
    els.panel.querySelector("#mjTitle").textContent = t.name;
    els.panel.querySelector(".mj-sub").textContent = t.role;
    els.close.setAttribute("aria-label", t.close);
    els.close.setAttribute("title", t.close);
    els.send.setAttribute("aria-label", t.send);
    els.input.setAttribute("placeholder", t.placeholder);
    els.input.setAttribute("aria-label", t.placeholder);
    els.foot.textContent = t.foot;
    renderChips();
  }

  function renderChips() {
    var t = T();
    els.chips.textContent = "";
    CHIPS.forEach(function (id) {
      var label = t.chips[id];
      if (!label) return;
      var b = mk("button", "mj-chip");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", function () { send(label, id); });
      els.chips.appendChild(b);
    });
  }

  function bubble(entry) {
    var d = mk("div", "mj-msg " + (entry.role === "user" ? "user" : "bot"));
    d.textContent = entry.role === "user" ? entry.text : textFor(entry.id);
    if (entry.role === "bot" && entry.wa) {
      var a = mk("a", "mj-wa");
      a.href = waUrl(WA_MSG[lang()]);
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "↗ " + T().waBtn;
      d.appendChild(mk("br"));
      d.appendChild(a);
    }
    return d;
  }

  function renderLog() {
    els.log.textContent = "";
    store.forEach(function (m) { els.log.appendChild(bubble(m)); });
    scrollDown();
  }

  function scrollDown() {
    requestAnimationFrame(function () { els.log.scrollTop = els.log.scrollHeight; });
  }

  function showTyping() {
    hideTyping();
    typingEl = mk("div", "mj-typing", "<i></i><i></i><i></i>");
    typingEl.setAttribute("aria-hidden", "true");
    els.log.appendChild(typingEl);
    scrollDown();
  }
  function hideTyping() {
    if (typingEl && typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
    typingEl = null;
  }

  function pushBot(id) {
    store.push({ role: "bot", id: id, wa: !!WA_AFTER[id] });
    renderLog();
  }

  function reply(text, directId) {
    var id;
    if (directId) {
      id = directId;
    } else {
      var t = norm(text);
      var m = matchIntent(text);
      if (m.item) id = m.item.id;
      else if (FATWA.test(t)) id = "oos";
      else if (THANKS.test(t)) id = "thanks";
      else if (GREET.test(t)) id = "greet";
      else id = "fallback";
    }
    var delay = Math.min(700, 320 + (text || "").length * 6);
    showTyping();
    setTimeout(function () { hideTyping(); pushBot(id); }, delay);
  }

  function send(text, directId) {
    var v = (text || "").replace(/\s+/g, " ").trim();
    if (!v) return;
    if (!isOpen) setOpen(true);
    store.push({ role: "user", text: v });
    renderLog();
    els.input.value = "";
    reply(v, directId);
  }

  function setOpen(v) {
    isOpen = !!v;
    els.panel.hidden = !isOpen;
    els.launcher.setAttribute("aria-expanded", isOpen ? "true" : "false");
    document.body.classList.toggle("mj-open", isOpen);
    if (isOpen) {
      if (!store.length) pushBot("greet");
      scrollDown();
      if (window.matchMedia("(min-width:761px)").matches) els.input.focus();
    } else {
      hideTyping();
    }
  }

  function bind() {
    els.launcher.addEventListener("click", function () { setOpen(!isOpen); });
    els.close.addEventListener("click", function () { setOpen(false); els.launcher.focus(); });
    els.form.addEventListener("submit", function (e) { e.preventDefault(); send(els.input.value); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen) { setOpen(false); els.launcher.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (!isOpen) return;
      if (els.root.contains(e.target)) return;
      setOpen(false);
    });
    if (I && I.onChange) I.onChange(function () { syncLabels(); renderLog(); });
  }

  function init() {
    if (!document.body) return;
    build();
    syncLabels();
    bind();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
