/* ===== إعدادات سريعة — عدّل من هنا ===== */
const WA_PHONE = "201004566441";                 // رقم واتساب الأكاديمية
const INTRO_VIDEO_URL = "";                      // ضع رابط تضمين الفيديو (YouTube / Bunny / Vimeo) هنا
const DISCOUNT_CODE = "";                        // كود خصم اختياري — لو فاضي مش هيظهر
const READ_WAIT_SECONDS = 2;                     // ثواني قبل ما يتاح تأكيد القراءة

const STORAGE_KEY = "huroof:diploma_read_v1";

/* ===== اللغة ===== */
const I = window.HUROOF_I18N;
const isEn = () => I && I.lang === "en";
const L = (ar, en) => (isEn() ? en : ar);

const COURSES = [
  {
    key: "quran", num: 1,
    title: "دورة القرآن الكريم", titleEn: "The Holy Quran",
    sub: "تلاوة صحيحة وضبط للحروف", subEn: "Correct recitation and precise letters",
    intro: "أساس الدبلومة كلها: تلاوة القرآن الكريم تلاوة صحيحة، وضبط مخارج الحروف وصفاتها، وخطة واضحة للحفظ والمراجعة.",
    introEn: "The foundation of the whole diploma: correct recitation of the Quran, mastery of letter articulation points and their qualities, and a clear plan for memorisation and revision.",
    groups: [
      { h: "اللي بتتعلمه", hEn: "What you learn", items: ["التلاوة الصحيحة وضبط المخارج والصفات", "أحكام التلاوة الأساسية وتطبيقها عمليًا", "خطة حفظ ومراجعة منتظمة للطالب"],
        itemsEn: ["Correct recitation and mastery of articulation points and qualities", "The core rules of recitation and applying them in practice", "A steady memorisation and revision plan for the student"] }
    ]
  },
  {
    key: "noor", num: 2,
    title: "دورة نور البيان كاملة", titleEn: "Complete Noor al-Bayan",
    sub: "تأسيس القراءة والكتابة من الصفر", subEn: "Building reading and writing from zero",
    intro: "شرح كامل لمنهج نور البيان خطوة بخطوة، لأنه أول منهج بيبدأ بيه معظم المعلمين مع الطلاب اللي لسه بيقرأوا.",
    introEn: "A full step-by-step walkthrough of the Noor al-Bayan method — the first method most teachers use with students who are still learning to read.",
    groups: [
      { h: "اللي بتتعلمه", hEn: "What you learn", items: ["شرح منهج نور البيان بالترتيب من أول حرف", "تدريب على التهجئة والمقاطع والكلمات", "تأسيس الطالب غير الناطق بالعربية على القراءة"],
        itemsEn: ["The Noor al-Bayan method in order, from the very first letter", "Practice on spelling, syllables and words", "Grounding a non-Arabic student in reading"] }
    ]
  },
  {
    key: "fawasel", num: 3,
    title: "دورة الفواصل بالإنجليزي", titleEn: "Fawasil in English",
    sub: "شرح الفواصل وعلامات الوقف بالإنجليزية", subEn: "Verse markers and stop signs explained in English",
    intro: "دورة الفواصل بشرح إنجليزي، لأن الطالب الأجنبي محتاج يفهم علامات الوقف ومصطلحاتها بلغته.",
    introEn: "The Fawasil course taught in English, because a non-Arab student needs to understand the stop signs and their terms in their own language.",
    groups: [
      { h: "اللي بتتعلمه", hEn: "What you learn", items: ["الفواصل وعلامات الوقف ومعانيها", "إزاي تشرح الوقف والابتداء بالإنجليزية", "تدريب عملي على التطبيق داخل الحصة"],
        itemsEn: ["Fawasil, stop signs and what they mean", "How to explain stopping and starting in English", "Hands-on practice inside the lesson"] }
    ]
  },
  {
    key: "tajweed", num: 4,
    title: "دورة التجويد بالإنجليزي كاملة", titleEn: "Complete Tajweed in English",
    sub: "أحكام التجويد كاملة بشرح إنجليزي", subEn: "All the rules of Tajweed, explained in English",
    intro: "التجويد كامل باللغة الإنجليزية: من مخارج الحروف لحد أحكام النون والميم والمدود، بطريقة تنفع مع الطالب الأجنبي.",
    introEn: "Full Tajweed in English: from articulation points to the rules of noon, meem and elongation, in a way that works with non-Arab students.",
    groups: [
      { h: "اللي بتتعلمه", hEn: "What you learn", items: ["مخارج الحروف وصفاتها", "أحكام النون والميم والمدود", "تطبيق عملي على التلاوة وتصحيح الأخطاء"],
        itemsEn: ["Articulation points and letter qualities", "The rules of noon, meem and elongation", "Practical application on recitation and correcting mistakes"] }
    ]
  },
  {
    key: "games", num: 5,
    title: "دورة تصميم الألعاب التعليمية التفاعلية", titleEn: "Interactive educational games",
    sub: "حصص ممتعة وألعاب بتخلّي الطالب يستنى الحصة", subEn: "Lessons students enjoy and look forward to",
    intro: "تحويل الحصة لحاجة الطالب بيستمتع بيها: تصميم ألعاب تعليمية تفاعلية تخدم هدف الدرس.",
    introEn: "Turn the lesson into something the student enjoys: designing interactive educational games that serve the aim of the lesson.",
    groups: [
      { h: "اللي بتتعلمه", hEn: "What you learn", items: ["أدوات تصميم الألعاب التعليمية", "بناء ألعاب لمفردات القرآن واللغة العربية", "ربط اللعبة بهدف الحصة مش للتسلية بس"],
        itemsEn: ["Tools for designing educational games", "Building games for Quran and Arabic vocabulary", "Tying the game to the lesson aim, not just for fun"] }
    ]
  },
  {
    key: "arabic", num: 6,
    title: "دورة اللغة العربية للناطقين بغيرها", titleEn: "Arabic for non-native speakers",
    sub: "تعليم العربية لغير الناطقين بها", subEn: "Teaching Arabic to non-Arabic speakers",
    intro: "طريقة تعليم العربية للناطقين بغيرها، من أول مهارة الاستماع لحد ما الطالب يقرأ ويكتب.",
    introEn: "How to teach Arabic to non-native speakers, from the first listening skill to the point where the student reads and writes.",
    groups: [
      { h: "اللي بتتعلمه", hEn: "What you learn", items: ["المهارات الأربعة: استماع وتحدث وقراءة وكتابة", "خطط دروس مبسطة حسب مستوى الطالب", "التعامل مع المستويات المختلفة في نفس المجموعة"],
        itemsEn: ["The four skills: listening, speaking, reading and writing", "Simple lesson plans matched to the student's level", "Handling different levels in the same group"] }
    ]
  },
  {
    key: "class", num: 7,
    title: "إدارة الحصة بالإنجليزي", titleEn: "Class management in English",
    sub: "لغة الصف وإدارة الحصة أونلاين", subEn: "Classroom language and running a class online",
    intro: "إدارة الحصة أونلاين بالإنجليزية: الكلام اللي بتقوله في الحصة، والتعامل مع الطالب وولي الأمر.",
    introEn: "Running a class online in English: what you say in the lesson, and how to handle the student and the parent.",
    groups: [
      { h: "اللي بتتعلمه", hEn: "What you learn", items: ["لغة الصف الإنجليزية اللي بتستخدمها كل حصة", "إدارة الحصة على Zoom والأدوات التفاعلية", "التعامل مع الطالب وولي الأمر باحترافية"],
        itemsEn: ["The English classroom language you use every lesson", "Running a class on Zoom and with interactive tools", "Working with students and parents professionally"] }
    ]
  },
  {
    key: "islamic", num: 8,
    title: "دورة الدراسات الإسلامية بالإنجليزية", titleEn: "Islamic Studies in English",
    sub: "العقيدة والفقه والسيرة بشرح إنجليزي", subEn: "Aqeedah, Fiqh and Seerah explained in English",
    intro: "الدراسات الإسلامية للناطقين بغير العربية: إزاي توصل المفاهيم صح وبلغة سهلة.",
    introEn: "Islamic Studies for non-Arabic speakers: how to deliver the concepts correctly, in simple language.",
    groups: [
      { h: "اللي بتتعلمه", hEn: "What you learn", items: ["العقيدة والفقه والسيرة بشرح إنجليزي", "تبسيط المفاهيم لغير الناطقين بالعربية", "أنشطة صفية تثبّت المعلومة"],
        itemsEn: ["Aqeedah, Fiqh and Seerah explained in English", "Simplifying concepts for non-native speakers", "Class activities that make it stick"] }
    ]
  },
  {
    key: "canva", num: 9,
    title: "ورشة تصميم احترافي (Canva)", titleEn: "Professional design workshop (Canva)",
    sub: "مواد تعليمية ومنشورات بشكل احترافي", subEn: "Teaching materials and posts that look professional",
    intro: "ورشة عملية على Canva: تصميم مواد الدبلومة والمنشورات بشكل احترافي من غير خبرة تصميم سابقة.",
    introEn: "A hands-on Canva workshop: designing the diploma materials and posts professionally with no prior design experience.",
    groups: [
      { h: "اللي بتتعلمه", hEn: "What you learn", items: ["أساسيات Canva خطوة بخطوة", "قوالب جاهزة لمواد الحصص والمنشورات", "هوية بصرية بسيطة لصفحتك أو أكاديميتك"],
        itemsEn: ["Canva basics, step by step", "Ready-made templates for lesson materials and posts", "A simple visual identity for your page or academy"] }
    ]
  }
];

/* ===== أدوات مساعدة ===== */
function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
function num(n) { return isEn() ? String(n) : ar(n); }
function waUrl(msg) {
  return "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(msg);
}
const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const el = $("huroofToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 3600);
}

/* ===== روابط الواتساب (عربي / إنجليزي) ===== */
function applyWaLinks(scope) {
  (scope || document).querySelectorAll("[data-wa]").forEach((el) => {
    const arMsg = el.getAttribute("data-wa") || "السلام عليكم، عايز أعرف تفاصيل الدبلومة الشاملة لأكاديمية حروف";
    const enMsg = el.getAttribute("data-wa-en") || "Hello, I would like the details of the Comprehensive Diploma at Huroof International Academy.";
    el.setAttribute("href", waUrl(isEn() ? enMsg : arMsg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });
}

/* ===== الوضع الليلي ===== */
(function theme() {
  let saved = null;
  try { saved = localStorage.getItem("huroof:theme"); } catch (e) {}
  if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");
  const btn = $("themeToggle");
  const sync = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (!btn) return;
    const arLabel = dark ? "الوضع النهاري" : "الوضع الليلي";
    const enLabel = dark ? "Switch to light mode" : "Switch to dark mode";
    btn.setAttribute("aria-label", isEn() ? enLabel : arLabel);
    btn.setAttribute("data-en-aria", enLabel);
  };
  sync();
  if (btn) btn.addEventListener("click", () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (dark) document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", "dark");
    try { localStorage.setItem("huroof:theme", dark ? "light" : "dark"); } catch (e) {}
    sync();
  });
  window.__syncThemeLabel = sync;
})();

/* ===== الفيديو التعريفي ===== */
(function video() {
  const stage = $("videoStage");
  if (!stage) return;
  const url = (INTRO_VIDEO_URL || "").trim();
  if (url.startsWith("http")) {
    const f = document.createElement("iframe");
    f.src = url;
    f.loading = "lazy";
    f.allow = "accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;fullscreen;";
    f.allowFullscreen = true;
    f.title = L("الفيديو التعريفي بأكاديمية حروف الدولية", "Intro video — Huroof International Academy");
    stage.innerHTML = "";
    stage.appendChild(f);
  }
})();

/* ===== محتوى الدبلومة: أيقونات + كروت التفاصيل ===== */
const state = { read: {}, unlocked: { 1: true }, openKey: null, allOpen: false };
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  if (saved && saved.read) {
    state.read = saved.read;
    const maxRead = Math.max(0, ...Object.keys(state.read).filter((k) => state.read[k]).map((k) => COURSES.find((c) => c.key === k)?.num || 0));
    for (let i = 1; i <= Math.min(maxRead + 1, COURSES.length); i++) state.unlocked[i] = true;
  }
} catch (e) {}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ read: state.read })); } catch (e) {}
}
function completedCount() { return COURSES.filter((c) => state.read[c.key]).length; }
function isAllDone() { return completedCount() === COURSES.length; }
function total() { return COURSES.length; }

function buildGrid() {
  const grid = $("iconGrid");
  if (!grid) return;
  grid.innerHTML = "";
  COURSES.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "course-icon-btn";
    b.dataset.key = c.key;
    b.dataset.num = String(c.num);
    const hint = state.read[c.key]
      ? L("تمت القراءة", "Read")
      : state.unlocked[c.num]
        ? L("اقرأ التفاصيل", "Read the details")
        : L("تُفتح بعد الدورة " + num(c.num - 1), "Unlocks after course " + (c.num - 1));
    b.innerHTML =
      '<span class="ci-done" hidden></span>' +
      '<span class="ci-badge"><b>' + num(c.num) + "</b></span>" +
      '<span class="ci-text"><span class="ci-num">' + L("الدورة " + num(c.num) + " من " + num(total()), "Course " + c.num + " of " + total()) + "</span>" +
      '<span class="ci-title">' + L(c.title, c.titleEn) + "</span>" +
      '<span class="ci-hint">' + hint + "</span></span>";
    b.addEventListener("click", () => openCourse(c.key));
    grid.appendChild(b);
  });
  if (state.openKey) markActive(state.openKey);
}

function markActive(key) {
  document.querySelectorAll(".course-icon-btn").forEach((b) => {
    const n = Number(b.dataset.num);
    b.classList.toggle("active", b.dataset.key === key);
    b.classList.toggle("locked", !state.unlocked[n] && !state.allOpen);
    const d = b.querySelector(".ci-done");
    if (d) d.hidden = !state.read[b.dataset.key];
  });
}

function buildCards() {
  const stack = $("detailStack");
  if (!stack) return;
  stack.innerHTML = "";
  COURSES.forEach((c) => {
    const card = document.createElement("article");
    card.className = "detail-card" + (state.openKey === c.key || state.allOpen ? " show" : "");
    card.id = "card-" + c.key;
    const groups = c.groups.map((g) => {
      const items = isEn() ? (g.itemsEn || g.items) : g.items;
      return '<div class="axis-card"><h4>' + L(g.h, g.hEn || g.h) + '</h4><ul>' + items.map((i) => "<li>" + i + "</li>").join("") + "</ul></div>";
    }).join("");
    const cTitle = L(c.title, c.titleEn);
    card.innerHTML =
      '<div class="detail-head"><div><h3>' + cTitle + "</h3><small>" + L(c.sub, c.subEn) + "</small></div>" +
      '<span class="pill">' + L("الدورة " + num(c.num) + " من " + num(total()), "Course " + c.num + " of " + total()) + "</span></div>" +
      '<div class="detail-body">' +
        "<p>" + L(c.intro, c.introEn) + "</p>" +
        '<div class="axis-grid">' + groups + "</div>" +
        '<div class="confirm-box">' +
          '<label class="confirm-label"><input type="checkbox" id="chk-' + c.key + '"> <span>' + L("أكدت إني قريت تفاصيل «" + c.title + "» كاملة", "I've read the full details of “" + c.titleEn + "”") + "</span></label>" +
          '<button type="button" class="confirm-btn" id="btn-' + c.key + '" disabled>' + L("اقرأ التفاصيل (" + num(READ_WAIT_SECONDS) + " ثوانٍ)...", "Reading (" + READ_WAIT_SECONDS + "s)...") + "</button>" +
        "</div>" +
        '<div class="detail-foot">' +
          '<a class="btn-wa" data-wa="السلام عليكم، عايز أستفسر عن ' + c.title + ' في الدبلومة الشاملة لأكاديمية حروف" data-wa-en="Hello, I have a question about the ' + c.titleEn + ' course in the Comprehensive Diploma.">' + L("استفسر عن الدورة واتساب", "Ask about this course") + "</a>" +
          (c.num < total()
            ? '<button type="button" class="btn-ghost" id="next-' + c.key + '">' + L("الدورة اللي بعدها", "Next course") + "</button>"
            : '<a class="btn-ghost" href="#unlockCard">' + L("خطوات الاشتراك", "Enrolment steps") + "</a>") +
        "</div>" +
      "</div>";
    stack.appendChild(card);

    const chk = card.querySelector("#chk-" + c.key);
    const btn = card.querySelector("#btn-" + c.key);
    chk.addEventListener("change", () => { btn.disabled = !chk.checked || btn.dataset.ready !== "1"; });
    btn.addEventListener("click", () => confirmCourse(c.key));
    const next = card.querySelector("#next-" + c.key);
    if (next) next.addEventListener("click", () => {
      const nxt = COURSES.find((x) => x.num === c.num + 1);
      if (nxt) openCourse(nxt.key);
    });
    if (state.read[c.key] && btn.dataset.ready !== "1") {
      btn.dataset.ready = "1";
      btn.textContent = L("تأكيد القراءة والانتقال للدورة اللي بعدها", "Confirm and go to the next course");
    }
  });
  applyWaLinks(stack);
}

function openCourse(key) {
  const c = COURSES.find((x) => x.key === key);
  if (!c) return;
  if (!state.unlocked[c.num] && !state.allOpen) {
    showToast(L("الدورة دي بتفتح بعد ما تأكد قراءة الدورة " + num(c.num - 1), "This course unlocks after you confirm course " + (c.num - 1)));
    return;
  }
  state.openKey = key;
  document.querySelectorAll(".detail-card").forEach((el) => el.classList.remove("show"));
  const card = $("card-" + key);
  if (card) {
    card.classList.add("show");
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    startWait(key);
  }
  markActive(key);
}

function startWait(key) {
  const btn = $("btn-" + key);
  if (!btn || btn.dataset.ready === "1") return;
  let left = READ_WAIT_SECONDS;
  btn.disabled = true;
  btn.textContent = L("اقرأ التفاصيل (" + num(left) + " ثوانٍ)...", "Reading (" + left + "s)...");
  const t = setInterval(() => {
    left -= 1;
    if (left > 0) { btn.textContent = L("اقرأ التفاصيل (" + num(left) + " ثوانٍ)...", "Reading (" + left + "s)..."); return; }
    clearInterval(t);
    btn.dataset.ready = "1";
    btn.textContent = L("تأكيد القراءة والانتقال للدورة اللي بعدها", "Confirm and go to the next course");
    const chk = $("chk-" + key);
    btn.disabled = !(chk && chk.checked);
  }, 1000);
}

function confirmCourse(key) {
  const c = COURSES.find((x) => x.key === key);
  if (!c) return;
  const chk = $("chk-" + key);
  if (!chk || !chk.checked) {
    showToast(L("علّم على المربع الأول بعد ما تقرأ التفاصيل", "Tick the box first, after you've read the details"));
    return;
  }
  state.read[key] = true;
  saveState();
  state.unlocked[Math.min(c.num + 1, total())] = true;
  render();
  const nxt = COURSES.find((x) => x.num === c.num + 1);
  if (nxt) {
    showToast(L("تمام، الدورة " + num(nxt.num) + " اتفتحت", "Course " + nxt.num + " is now unlocked"));
    openCourse(nxt.key);
  } else {
    showToast(L("كمّلت كل الدورات — خطوات الاشتراك ظهرت تحت", "You've finished all the courses — the enrolment steps are below"));
  }
}

function render() {
  buildGrid();
  buildCards();
  const done = completedCount();
  const pct = Math.round((done / total()) * 100);
  const fill = $("progressFill");
  const label = $("progressLabel");
  const hint = $("progressHint");
  if (fill) fill.style.width = pct + "%";
  if (label) label.textContent = L("التقدم: " + num(done) + " / " + num(total()) + " دورات", "Progress: " + done + " / " + total() + " courses");
  if (hint) hint.textContent = isAllDone()
    ? L("تم تأكيد قراءة " + num(total()) + " من " + num(total()) + " دورات — خطوات الاشتراك جاهزة تحت ", "All " + total() + " courses confirmed — the enrolment steps are ready below")
    : L("اقرأ الدورة المفتوحة، علّم على المربع، واضغط تأكيد — وهتفتح اللي بعدها.", "Read the open course, tick the box, then confirm — the next one unlocks.");
  const unlock = $("unlockCard");
  if (unlock) unlock.classList.toggle("show", isAllDone());
  if (state.openKey) {
    document.querySelectorAll(".detail-card").forEach((el) => el.classList.toggle("show", el.id === "card-" + state.openKey));
    markActive(state.openKey);
  }
  const allBtn = $("viewAllBtn");
  if (allBtn) allBtn.textContent = state.allOpen ? L("رجوع للتسلسل", "Back to the sequence") : L("عرض كل الدورات", "Show all courses");
}

/* عرض كل الدورات دفعة واحدة */
const allBtn = $("viewAllBtn");
if (allBtn) allBtn.addEventListener("click", () => {
  state.allOpen = !state.allOpen;
  allBtn.classList.toggle("all-on", state.allOpen);
  allBtn.textContent = state.allOpen ? L("رجوع للتسلسل", "Back to the sequence") : L("عرض كل الدورات", "Show all courses");
  if (state.allOpen) {
    document.querySelectorAll(".detail-card").forEach((el) => el.classList.add("show"));
    document.querySelectorAll(".course-icon-btn").forEach((b) => b.classList.remove("locked"));
    showToast(L("كل الدورات مفتوحة للعرض — التأكيد لسه بالترتيب", "All courses are open to browse — confirming still follows the order"));
  } else if (state.openKey) {
    document.querySelectorAll(".detail-card").forEach((el) => el.classList.toggle("show", el.id === "card-" + state.openKey));
    render();
  }
});

/* كود الخصم */
(function code() {
  const box = $("codeBox");
  if (!box) return;
  if (!DISCOUNT_CODE) { box.hidden = true; return; }
  $("codeVal").textContent = DISCOUNT_CODE;
  $("copyCode").addEventListener("click", () => {
    navigator.clipboard?.writeText(DISCOUNT_CODE).then(
      () => showToast(L("تم نسخ الكود", "Code copied")),
      () => showToast(L("انسخ الكود يدوي: " + DISCOUNT_CODE, "Copy the code manually: " + DISCOUNT_CODE))
    );
  });
  const send = $("sendCode");
  send.setAttribute("data-wa", "السلام عليكم، كود الخصم بتاعي: " + DISCOUNT_CODE + " — عايز أشترك في الدبلومة الشاملة");
  send.setAttribute("data-wa-en", "Hello, my discount code is " + DISCOUNT_CODE + " — I'd like to join the Comprehensive Diploma.");
})();

buildCards();
render();
applyWaLinks(document);

/* عند تغيير اللغة: أعد بناء كل المحتوى الديناميكي */
if (I && I.onChange) I.onChange(() => {
  render();
  applyWaLinks(document);
  if (window.__syncThemeLabel) window.__syncThemeLabel();
});

/* keep the floating WhatsApp pill from covering in-page buttons */
(function () {
  const pill = document.querySelector('.wa-float');
  if (!pill) return;
  const items = Array.from(document.querySelectorAll('a,button,summary,input,select'))
    .filter(el => el !== pill && !pill.contains(el));
  const overlaps = () => {
    const p = pill.getBoundingClientRect();
    return items.some(el => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return false;
      return !(r.right <= p.left || r.left >= p.right || r.bottom <= p.top || r.top >= p.bottom);
    });
  };
  const check = () => pill.classList.toggle('is-dodging', overlaps());
  let t = null;
  const later = () => { clearTimeout(t); t = setTimeout(check, 140); };
  window.addEventListener('scroll', later, { passive: true });
  window.addEventListener('resize', later);
  setTimeout(check, 350);
})();

/* ===== قائمة الموقع (الأقسام) ===== */
(function siteMenu() {
  const btn = $("menuBtn");
  const panel = $("siteMenu");
  const back = $("menuBackdrop");
  if (!btn || !panel) return;
  const setOpen = (open) => {
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (back) back.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  };
  btn.addEventListener("click", () => setOpen(panel.hidden));
  panel.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  if (back) back.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { setOpen(false); btn.focus(); } });
  document.addEventListener("click", (e) => {
    if (panel.hidden) return;
    if (panel.contains(e.target) || btn.contains(e.target)) return;
    setOpen(false);
  });
  window.addEventListener("resize", () => { if (!panel.hidden && window.innerWidth > 900) setOpen(false); });
})();
