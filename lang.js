(function () {
  function applyLang(lang) {
    if (lang === "en") {
      document.body.classList.add("en");
      document.documentElement.lang = "en";
    } else {
      document.body.classList.remove("en");
      document.documentElement.lang = "ja";
    }
    try { localStorage.setItem("rjd_site_lang", lang); } catch (e) {}
    var btn = document.getElementById("langToggle");
    if (btn) btn.textContent = lang === "en" ? "日本語" : "English";
  }

  window.toggleLang = function () {
    var isEn = document.body.classList.contains("en");
    applyLang(isEn ? "ja" : "en");
  };

  document.addEventListener("DOMContentLoaded", function () {
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get("lang");
    var saved = null;
    try { saved = localStorage.getItem("rjd_site_lang"); } catch (e) {}
    var initial = urlLang || saved || (navigator.language && navigator.language.startsWith("en") ? "en" : "ja");
    applyLang(initial === "en" ? "en" : "ja");
  });
})();
