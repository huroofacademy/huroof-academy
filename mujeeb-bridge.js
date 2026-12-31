/* ==========================================================================
   جسر بين مجيب (assets/mujeeb.js) وتبديل اللغة في هذا الموقع.
   مجيب بيتوقع window.HUROOF_I18N بلغة حالية ودالة onChange.
   ========================================================================== */
(function () {
  var subs = [];
  window.HUROOF_I18N = {
    get lang() {
      try { return localStorage.getItem('huroof_lang') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
    },
    onChange: function (fn) { if (typeof fn === 'function') subs.push(fn); },
    fire: function (lang) {
      for (var i = 0; i < subs.length; i++) { try { subs[i](lang); } catch (e) {} }
    }
  };
})();
