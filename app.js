/* ===== إعدادات سريعة — عدّل من هنا ===== */
const WA_PHONE = "201004566441";                 // رقم واتساب الأكاديمية
const INTRO_VIDEO_URL = "";                      // ضع رابط تضمين الفيديو (YouTube / Bunny / Vimeo) هنا
const DISCOUNT_CODE = "";                        // كود خصم اختياري — لو فاضي مش هيظهر
const READ_WAIT_SECONDS = 2;                     // ثواني قبل ما يتاح تأكيد القراءة

const STORAGE_KEY = "huroof:diploma_read_v1";

const COURSES = [
  {
    key: "quran", num: 1, title: "دورة القرآن الكريم",
    sub: "تلاوة صحيحة وضبط للحروف",
    intro: "أساس الدبلومة كلها: تلاوة القرآن الكريم تلاوة صحيحة، وضبط مخارج الحروف وصفاتها، وخطة واضحة للحفظ والمراجعة.",
    groups: [
      { h: "اللي بتتعلمه", items: ["التلاوة الصحيحة وضبط المخارج والصفات", "أحكام التلاوة الأساسية وتطبيقها عمليًا", "خطة حفظ ومراجعة منتظمة للطالب"] }
    ]
  },
  {
    key: "noor", num: 2, title: "دورة نور البيان كاملة",
    sub: "تأسيس القراءة والكتابة من الصفر",
    intro: "شرح كامل لمنهج نور البيان خطوة بخطوة، لأنه أول منهج بيبدأ بيه معظم المعلمين مع الطلاب اللي لسه بيقرأوا.",
    groups: [
      { h: "اللي بتتعلمه", items: ["شرح منهج نور البيان بالترتيب من أول حرف", "تدريب على التهجئة والمقاطع والكلمات", "تأسيس الطالب غير الناطق بالعربية على القراءة"] }
    ]
  },
  {
    key: "fawasel", num: 3, title: "دورة الفواصل بالإنجليزي",
    sub: "شرح الفواصل وعلامات الوقف بالإنجليزية",
    intro: "دورة الفواصل بشرح إنجليزي، لأن الطالب الأجنبي محتاج يفهم علامات الوقف ومصطلحاتها بلغته.",
    groups: [
      { h: "اللي بتتعلمه", items: ["الفواصل وعلامات الوقف ومعانيها", "إزاي تشرح الوقف والابتداء بالإنجليزية", "تدريب عملي على التطبيق داخل الحصة"] }
    ]
  },
  {
    key: "tajweed", num: 4, title: "دورة التجويد بالإنجليزي كاملة",
    sub: "أحكام التجويد كاملة بشرح إنجليزي",
    intro: "التجويد كامل باللغة الإنجليزية: من مخارج الحروف لحد أحكام النون والميم والمدود، بطريقة تنفع مع الطالب الأجنبي.",
    groups: [
      { h: "اللي بتتعلمه", items: ["مخارج الحروف وصفاتها", "أحكام النون والميم والمدود", "تطبيق عملي على التلاوة وتصحيح الأخطاء"] }
    ]
  },
  {
    key: "games", num: 5, title: "دورة تصميم الألعاب التعليمية التفاعلية",
    sub: "حصص ممتعة وألعاب بتخلّي الطالب يستنى الحصة",
    intro: "تحويل الحصة لحاجة الطالب بيستمتع بيها: تصميم ألعاب تعليمية تفاعلية تخدم هدف الدرس.",
    groups: [
      { h: "اللي بتتعلمه", items: ["أدوات تصميم الألعاب التعليمية", "بناء ألعاب لمفردات القرآن واللغة العربية", "ربط اللعبة بهدف الحصة مش للتسلية بس"] }
    ]
  },
  {
    key: "arabic", num: 6, title: "دورة اللغة العربية للناطقين بغيرها",
    sub: "تعليم العربية لغير الناطقين بها",
    intro: "طريقة تعليم العربية للناطقين بغيرها، من أول مهارة الاستماع لحد ما الطالب يقرأ ويكتب.",
    groups: [
      { h: "اللي بتتعلمه", items: ["المهارات الأربعة: استماع وتحدث وقراءة وكتابة", "خطط دروس مبسطة حسب مستوى الطالب", "التعامل مع المستويات المختلفة في نفس المجموعة"] }
    ]
  },
  {
    key: "class", num: 7, title: "إدارة الحصة بالإنجليزي",
    sub: "لغة الصف وإدارة الحصة أونلاين",
    intro: "إدارة الحصة أونلاين بالإنجليزية: الكلام اللي بتقوله في الحصة، والتعامل مع الطالب وولي الأمر.",
    groups: [
      { h: "اللي بتتعلمه", items: ["لغة الصف الإنجليزية اللي بتستخدمها كل حصة", "إدارة الحصة على Zoom والأدوات التفاعلية", "التعامل مع الطالب وولي الأمر باحترافية"] }
    ]
  },
  {
    key: "islamic", num: 8, title: "دورة الدراسات الإسلامية بالإنجليزية",
    sub: "العقيدة والفقه والسيرة بشرح إنجليزي",
    intro: "الدراسات الإسلامية للناطقين بغير العربية: إزاي توصل المفاهيم صح وبلغة سهلة.",
    groups: [
      { h: "اللي بتتعلمه", items: ["العقيدة والفقه والسيرة بشرح إنجليزي", "تبسيط المفاهيم لغير الناطقين بالعربية", "أنشطة صفية تثبّت المعلومة"] }
    ]
  },
  {
    key: "canva", num: 9, title: "ورشة تصميم احترافي (Canva)",
    sub: "مواد تعليمية ومنشورات بشكل احترافي",
    intro: "ورشة عملية على Canva: تصميم مواد الدبلومة والمنشورات بشكل احترافي من غير خبرة تصميم سابقة.",
    groups: [
      { h: "اللي بتتعلمه", items: ["أساسيات Canva خطوة بخطوة", "قوالب جاهزة لمواد الحصص والمنشورات", "هوية بصرية بسيطة لصفحتك أو أكاديميتك"] }
    ]
  }
];

/* ===== أدوات مساعدة ===== */
function ar(n){return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d];});}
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

/* ===== الوضع الليلي ===== */
(function theme() {
  let saved = null;
  try { saved = localStorage.getItem("huroof:theme"); } catch (e) {}
  if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");
  const btn = $("themeToggle");
  const sync = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (btn) btn.setAttribute("aria-label", dark ? "الوضع النهاري" : "الوضع الليلي");
  };
  sync();
  if (btn) btn.addEventListener("click", () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (dark) document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", "dark");
    try { localStorage.setItem("huroof:theme", dark ? "light" : "dark"); } catch (e) {}
    sync();
  });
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
    f.title = "الفيديو التعريفي بأكاديمية حروف الدولية";
    stage.innerHTML = "";
    stage.appendChild(f);
  }
})();

/* ===== كل روابط الواتساب ===== */
document.querySelectorAll("[data-wa]").forEach((el) => {
  el.setAttribute("href", waUrl(el.getAttribute("data-wa") || "السلام عليكم، عايز أعرف تفاصيل الدبلومة الشاملة لأكاديمية حروف"));
  el.setAttribute("target", "_blank");
  el.setAttribute("rel", "noopener");
});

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
    b.innerHTML =
      '<span class="ci-done" hidden></span>' +
      '<span class="ci-badge"><b>' + ar(c.num) + "</b></span>" +
      '<span class="ci-text"><span class="ci-num">الدورة ' + c.num + " من " + COURSES.length + "</span>" +
      '<span class="ci-title">' + c.title + "</span>" +
      '<span class="ci-hint">' + (state.read[c.key] ? "تمت القراءة" : state.unlocked[c.num] ? "اقرأ التفاصيل" : "تُفتح بعد الدورة " + (c.num - 1)) + "</span></span>";
    b.addEventListener("click", () => openCourse(c.key));
    grid.appendChild(b);
  });
}

function buildCards() {
  const stack = $("detailStack");
  if (!stack) return;
  stack.innerHTML = "";
  COURSES.forEach((c) => {
    const card = document.createElement("article");
    card.className = "detail-card";
    card.id = "card-" + c.key;
    const groups = c.groups.map((g) => '<div class="axis-card"><h4>' + g.h + '</h4><ul>' + g.items.map((i) => "<li>" + i + "</li>").join("") + "</ul></div>"
    ).join("");
    card.innerHTML =
      '<div class="detail-head"><div><h3>' + c.title + "</h3><small>" + c.sub + "</small></div>" +
      '<span class="pill">الدورة ' + c.num + " من " + COURSES.length + "</span></div>" +
      '<div class="detail-body">' +
        '<p>' + c.intro + "</p>" +
        '<div class="axis-grid">' + groups + "</div>" +
        '<div class="confirm-box">' +
          '<label class="confirm-label"><input type="checkbox" id="chk-' + c.key + '"> <span>أكدت إني قريت تفاصيل «' + c.title + '» كاملة</span></label>' +
          '<button type="button" class="confirm-btn" id="btn-' + c.key + '" disabled>اقرأ التفاصيل (' + READ_WAIT_SECONDS + ' ثوانٍ)...</button>' +
        "</div>" +
        '<div class="detail-foot">' +
          '<a class="btn-wa" data-wa="السلام عليكم، عايز أستفسر عن ' + c.title + ' في الدبلومة الشاملة لأكاديمية حروف"> استفسر عن الدورة واتساب</a>' +
          (c.num < COURSES.length ? '<button type="button" class="btn-ghost" id="next-' + c.key + '">الدورة اللي بعدها </button>' : '<a class="btn-ghost" href="#unlockCard">خطوات الاشتراك </a>') +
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
  });
  stack.querySelectorAll("[data-wa]").forEach((el) => {
    el.setAttribute("href", waUrl(el.getAttribute("data-wa")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });
}

function openCourse(key) {
  const c = COURSES.find((x) => x.key === key);
  if (!c) return;
  if (!state.unlocked[c.num] && !state.allOpen) {
    showToast("الدورة دي بتفتح بعد ما تأكد قراءة الدورة " + (c.num - 1));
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
  document.querySelectorAll(".course-icon-btn").forEach((b) => b.classList.toggle("active", b.dataset.key === key));
}

function startWait(key) {
  const btn = $("btn-" + key);
  if (!btn || btn.dataset.ready === "1") return;
  let left = READ_WAIT_SECONDS;
  btn.disabled = true;
  btn.textContent = "اقرأ التفاصيل (" + left + " ثوانٍ)...";
  const t = setInterval(() => {
    left -= 1;
    if (left > 0) { btn.textContent = "اقرأ التفاصيل (" + left + " ثوانٍ)..."; return; }
    clearInterval(t);
    btn.dataset.ready = "1";
    btn.textContent = "تأكيد القراءة والانتقال للدورة اللي بعدها";
    const chk = $("chk-" + key);
    btn.disabled = !(chk && chk.checked);
  }, 1000);
}

function confirmCourse(key) {
  const c = COURSES.find((x) => x.key === key);
  if (!c) return;
  const chk = $("chk-" + key);
  if (!chk || !chk.checked) { showToast("علّم على المربع الأول بعد ما تقرأ التفاصيل"); return; }
  state.read[key] = true;
  saveState();
  state.unlocked[Math.min(c.num + 1, COURSES.length)] = true;
  render();
  const nxt = COURSES.find((x) => x.num === c.num + 1);
  if (nxt) { showToast("تمام، الدورة " + nxt.num + " اتفتحت"); openCourse(nxt.key); }
  else { showToast("كمّلت كل الدورات — خطوات الاشتراك ظهرت تحت"); }
}

function render() {
  buildGrid();
  const done = completedCount();
  const total = COURSES.length;
  const pct = Math.round((done / total) * 100);
  const fill = $("progressFill");
  const label = $("progressLabel");
  const hint = $("progressHint");
  if (fill) fill.style.width = pct + "%";
  if (label) label.textContent = "التقدم: " + done + " / " + total + " دورات";
  if (hint) hint.textContent = isAllDone()
    ? "تم تأكيد قراءة " + total + " من " + total + " دورات — خطوات الاشتراك جاهزة تحت "
    : "اقرأ الدورة المفتوحة، علّم على المربع، واضغط تأكيد — وهتفتح اللي بعدها.";
  const unlock = $("unlockCard");
  if (unlock) unlock.classList.toggle("show", isAllDone());
  if (state.openKey) {
    document.querySelectorAll(".detail-card").forEach((el) => el.classList.toggle("show", el.id === "card-" + state.openKey));
    document.querySelectorAll(".course-icon-btn").forEach((b) => {
      const n = Number(b.dataset.num);
      b.classList.toggle("active", b.dataset.key === state.openKey);
      b.classList.toggle("locked", !state.unlocked[n] && !state.allOpen);
      const d = b.querySelector(".ci-done");
      if (d) d.hidden = !state.read[b.dataset.key];
    });
  }
}

/* عرض كل الدورات دفعة واحدة */
const allBtn = $("viewAllBtn");
if (allBtn) allBtn.addEventListener("click", () => {
  state.allOpen = !state.allOpen;
  allBtn.classList.toggle("all-on", state.allOpen);
  allBtn.textContent = state.allOpen ? "رجوع للتسلسل" : "عرض كل الدورات";
  if (state.allOpen) {
    document.querySelectorAll(".detail-card").forEach((el) => el.classList.add("show"));
    document.querySelectorAll(".course-icon-btn").forEach((b) => b.classList.remove("locked"));
    showToast("كل الدورات مفتوحة للعرض — التأكيد لسه بالترتيب");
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
      () => showToast("تم نسخ الكود"),
      () => showToast("انسخ الكود يدوي: " + DISCOUNT_CODE)
    );
  });
  $("sendCode").setAttribute("href", waUrl("السلام عليكم، كود الخصم بتاعي: " + DISCOUNT_CODE + " — عايز أشترك في الدبلومة الشاملة"));
})();

buildCards();
render();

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
