/* ===== اللغة: عربي افتراضي + تبديل إنجليزي ===== */
(function () {
  var KEY = "huroof:lang";
  var root = document.documentElement;
  var lang = "ar";
  try { if (localStorage.getItem(KEY) === "en") lang = "en"; } catch (e) {}
  var subs = [];
  var store = new WeakMap();
  var head = {};

  var EN = {
    title: "Huroof International Academy | Comprehensive Diploma for Quran Teachers",
    desc: "Huroof International Academy for the Holy Quran — qualifying and training male and female teachers of the Quran, Tajweed, Noor al-Bayan and Islamic Studies for non-Arabic speakers. The Comprehensive Diploma: 9 courses, 2 workshops, hands-on training and one-to-one follow-up.",
    ogTitle: "Comprehensive Diploma for Quran Teachers — Huroof International Academy",
    ogDesc: "A real path to teaching the Quran online: 9 courses + 2 workshops + hands-on training, one-to-one follow-up and a certificate of completion."
  };

  function orig(el) {
    var o = store.get(el);
    if (!o) {
      o = { html: el.innerHTML, aria: el.getAttribute("aria-label"), alt: el.getAttribute("alt"), title: el.getAttribute("title") };
      store.set(el, o);
    }
    return o;
  }
  function metaSel(k) {
    return k === "description" ? 'meta[name="description"]' : 'meta[property="' + k + '"]';
  }
  function getMeta(k) { var el = document.querySelector(metaSel(k)); return el ? el.getAttribute("content") : ""; }
  function setMeta(k, v) { var el = document.querySelector(metaSel(k)); if (el && v) el.setAttribute("content", v); }

  function apply() {
    var en = lang === "en";
    document.querySelectorAll("[data-en]").forEach(function (el) {
      var o = orig(el);
      el.innerHTML = en ? el.getAttribute("data-en") : o.html;
    });
    document.querySelectorAll("[data-en-aria]").forEach(function (el) {
      var o = orig(el);
      el.setAttribute("aria-label", en ? el.getAttribute("data-en-aria") : (o.aria || ""));
    });
    document.querySelectorAll("[data-en-alt]").forEach(function (el) {
      var o = orig(el);
      el.setAttribute("alt", en ? el.getAttribute("data-en-alt") : (o.alt || ""));
    });
    document.querySelectorAll("[data-en-title]").forEach(function (el) {
      var o = orig(el);
      el.setAttribute("title", en ? el.getAttribute("data-en-title") : (o.title || ""));
    });
    document.title = en ? EN.title : head.titleAr;
    setMeta("description", en ? EN.desc : head.descAr);
    setMeta("og:title", en ? EN.ogTitle : head.ogTitleAr);
    setMeta("og:description", en ? EN.ogDesc : head.ogDescAr);
    setMeta("og:locale", en ? "en_US" : "ar_AR");
    root.setAttribute("lang", en ? "en" : "ar");
    root.setAttribute("dir", en ? "ltr" : "rtl");
    root.setAttribute("data-lang", en ? "en" : "ar");
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = en ? "عربي" : "EN";
      btn.setAttribute("aria-label", en ? "التبديل إلى العربية" : "Switch to English");
      btn.setAttribute("title", en ? "عرض الموقع بالعربية" : "View the site in English");
    }
  }

  function init() {
    head.titleAr = document.title;
    head.descAr = getMeta("description");
    head.ogTitleAr = getMeta("og:title");
    head.ogDescAr = getMeta("og:description");
    apply();
  }

  function set(l) {
    lang = l === "en" ? "en" : "ar";
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply();
    subs.forEach(function (f) { try { f(lang); } catch (e) {} });
  }

  window.HUROOF_I18N = {
    get lang() { return lang; },
    set: set,
    onChange: function (f) { subs.push(f); },
    apply: apply
  };

  init();

  var btn = document.getElementById("langToggle");
  if (btn) btn.addEventListener("click", function () { set(lang === "en" ? "ar" : "en"); });
})();
