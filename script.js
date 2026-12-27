// Change la langue : le CSS affiche les textes qui correspondent à <html lang="...">.
const titles = {
  fr: "Chamsdine Koudri · Du besoin client à la solution",
  en: "Chamsdine Koudri · From customer need to solution",
};
const buttons = document.querySelectorAll("[data-lang]");
const videos = document.querySelectorAll("video");
const images = document.querySelectorAll("img[data-alt-en]");

images.forEach((img) => (img.dataset.altFr = img.alt));

function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.title = titles[lang];
  videos.forEach((video) => video.pause()); // la vidéo cachée ne doit pas continuer à jouer
  buttons.forEach((button) => button.setAttribute("aria-pressed", button.dataset.lang === lang));
  images.forEach((img) => (img.alt = lang === "en" ? img.dataset.altEn : img.dataset.altFr));
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    localStorage.setItem("lang", button.dataset.lang);
  });
});

// Choix déjà fait, sinon langue du navigateur.
const saved = localStorage.getItem("lang");
setLanguage(titles[saved] ? saved : navigator.language.startsWith("fr") ? "fr" : "en");
