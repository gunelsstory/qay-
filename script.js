"use strict";

// Saytı yayımlamazdan əvvəl bu bölməni öz məlumatlarınla yenilə.
const EVENT = {
  date: "Tarix açıqlanacaq", // Məsələn: "17 yanvar 2027"
  time: "11:00",
  price: 13,
  year: 2027,
  formUrl: "", // Google Forms-un iştirakçılar üçün açıq linkini bura yapışdır.
  logo: "./assets/logo.png",
  poster: "./assets/poster.jpg"
};

document.querySelectorAll("[data-date]").forEach(el => el.textContent = EVENT.date);
document.querySelectorAll("[data-time]").forEach(el => el.textContent = EVENT.time);
document.querySelectorAll("[data-price]").forEach(el => el.textContent = new Intl.NumberFormat("az-AZ", {maximumFractionDigits: 2}).format(EVENT.price));
document.querySelectorAll("[data-year]").forEach(el => el.textContent = EVENT.year);

function loadAsset(imageId, fallbackId, source) {
  const image = document.getElementById(imageId);
  const fallback = document.getElementById(fallbackId);
  if (!image || !fallback || !source) return;
  const showImage = () => { image.hidden = false; fallback.hidden = true; };
  image.addEventListener("load", showImage, {once: true});
  image.addEventListener("error", () => {
    image.hidden = true;
    fallback.hidden = false;
  }, {once: true});
  image.src = source;
  if (image.complete && image.naturalWidth > 0) showImage();
}
loadAsset("brand-image", "brand-fallback", EVENT.logo);
loadAsset("poster-image", "poster-fallback", EVENT.poster);

const buyButton = document.getElementById("buy-button");
const ticketNote = document.getElementById("ticket-note");
let registrationUrl = null;
try {
  const candidate = new URL(EVENT.formUrl);
  if (candidate.protocol === "https:") registrationUrl = candidate.href;
} catch {
  // Link əlavə edilməyibsə, düymə xarici səhifəyə keçməyəcək.
}

if (registrationUrl) {
  buyButton.href = registrationUrl;
  buyButton.target = "_blank";
  buyButton.rel = "noopener noreferrer";
} else {
  // Hazırlıq mərhələsindəki boş linki işlək qeydiyyat kimi göstərməyək.
  ticketNote.textContent = "Qeydiyyat linki tezliklə əlavə ediləcək.";
  buyButton.setAttribute("aria-disabled", "true");
  buyButton.addEventListener("click", event => {
    event.preventDefault();
    ticketNote.textContent = "Qeydiyyat hələ açılmayıb. Zəhmət olmasa daha sonra yenidən yoxlayın.";
    ticketNote.classList.add("pending");
  });
}
