(() => {
  "use strict";

  const supportedLanguages = new Set(["en", "ko"]);

  function languageFromEnvironment() {
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (requested && supportedLanguages.has(requested)) {
      return requested;
    }

    const preferred = navigator.languages ?? [navigator.language];
    return preferred.some((language) => language.toLowerCase().startsWith("ko"))
      ? "ko"
      : "en";
  }

  function updateLanguageLinks(language) {
    document.querySelectorAll("[data-preserve-language]").forEach((link) => {
      const url = new URL(link.getAttribute("href"), window.location.href);
      url.searchParams.set("lang", language);
      link.setAttribute("href", `${url.pathname}${url.search}${url.hash}`);
    });
  }

  function applyLanguage(language, updateAddress) {
    const selected = supportedLanguages.has(language) ? language : "en";
    document.documentElement.dataset.language = selected;
    document.documentElement.lang = selected;
    document.title = document.body.dataset[`title${selected === "ko" ? "Ko" : "En"}`];

    document.querySelectorAll("[data-lang]").forEach((element) => {
      element.hidden = element.dataset.lang !== selected;
    });

    document.querySelectorAll("[data-language-option]").forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        button.dataset.languageOption === selected ? "true" : "false",
      );
    });

    updateLanguageLinks(selected);

    if (updateAddress) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", selected);
      window.history.replaceState({}, "", url);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-language-option]").forEach((button) => {
      button.addEventListener("click", () => {
        applyLanguage(button.dataset.languageOption, true);
      });
    });

    applyLanguage(languageFromEnvironment(), false);
  });
})();
