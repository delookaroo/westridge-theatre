document.addEventListener("DOMContentLoaded", () => {
  setupMobileNav();

  const page = document.body.dataset.page;
  if (page === "current-season") {
    renderCurrentSeason();
  } else if (page === "past-shows") {
    renderPastShowsList();
  } else if (page === "gallery") {
    renderSchoolYearGallery();
  }
});

/* Mobile hamburger menu */
function setupMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

/* Render 4 Current Season shows with alternating Left/Right layout */
function renderCurrentSeason() {
  const container = document.getElementById("current-season-list");
  if (!container || typeof CURRENT_SEASON_SHOWS === "undefined") return;

  CURRENT_SEASON_SHOWS.forEach((show, index) => {
    const row = document.createElement("article");
    // Index 0 & 2: Text Left, Poster Right
    // Index 1 & 3: Poster Left, Text Right
    row.className = index % 2 === 1 ? "show-row show-row--reverse" : "show-row";

    // Text column
    const textCol = document.createElement("div");
    textCol.className = "show-text";

    const title = document.createElement("h2");
    title.className = "show-title";
    title.textContent = show.title;

    const auditionsLabel = document.createElement("p");
    auditionsLabel.className = "show-label";
    auditionsLabel.textContent = show.auditionsLabel || "Auditions";

    const auditionsDates = document.createElement("p");
    auditionsDates.className = "show-dates";
    auditionsDates.textContent = show.auditions;

    const showDatesLabel = document.createElement("p");
    showDatesLabel.className = "show-label";
    showDatesLabel.textContent = show.showDatesLabel || "Show Dates";

    const showDates = document.createElement("p");
    showDates.className = "show-dates";
    showDates.textContent = show.showDates;

    textCol.append(title, auditionsLabel, auditionsDates, showDatesLabel, showDates);

    // Poster column
    const posterCol = document.createElement("div");
    posterCol.className = "show-poster";

    if (show.posterImage && show.posterImage.trim() !== "") {
      const img = document.createElement("img");
      img.src = show.posterImage;
      img.alt = `${show.title} Poster`;
      img.onerror = () => {
        posterCol.innerHTML = "";
        posterCol.appendChild(createPosterPlaceholder(show.title));
      };
      posterCol.appendChild(img);
    } else {
      posterCol.appendChild(createPosterPlaceholder(show.title));
    }

    row.append(textCol, posterCol);
    container.appendChild(row);
  });
}

function createPosterPlaceholder(showTitle) {
  const box = document.createElement("div");
  box.className = "poster-placeholder";
  const label = document.createElement("span");
  label.textContent = `${showTitle} Poster`;
  const hint = document.createElement("small");
  hint.textContent = "Add poster image path in site-data.js";
  box.append(label, hint);
  return box;
}

/* Render Past Shows directory buttons */
function renderPastShowsList() {
  const container = document.getElementById("school-year-links");
  if (!container || typeof PAST_SHOWS_YEARS === "undefined") return;

  PAST_SHOWS_YEARS.forEach((yearObj) => {
    const link = document.createElement("a");
    link.className = "year-button";
    link.href = `gallery.html?year=${encodeURIComponent(yearObj.id)}`;
    link.textContent = yearObj.label;
    container.appendChild(link);
  });
}

/* Render selected School Year Gallery Page */
function renderSchoolYearGallery() {
  if (typeof PAST_SHOWS_YEARS === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const yearId = params.get("year");
  const yearData =
    PAST_SHOWS_YEARS.find((y) => y.id === yearId) || PAST_SHOWS_YEARS[0];

  const pageTitle = document.getElementById("gallery-year-title");
  const container = document.getElementById("gallery-shows-container");
  if (!yearData || !pageTitle || !container) return;

  pageTitle.textContent = yearData.label;
  document.title = `${yearData.label} | Westridge Theatre`;

  const lightboxImages = [];

  yearData.shows.forEach((show) => {
    const section = document.createElement("section");
    section.className = "gallery-show-section";

    const showHeading = document.createElement("h2");
    showHeading.className = "gallery-show-title";
    showHeading.textContent = show.title;

    const grid = document.createElement("div");
    grid.className = "gallery-grid";

    const hasRealImages = Array.isArray(show.images) && show.images.length > 0;
    const totalSlots = hasRealImages
      ? show.images.length
      : (show.placeholderCount !== undefined ? show.placeholderCount : 21);
    
    for (let i = 0; i < totalSlots; i++) {
      const item = document.createElement("div");
      item.className = "gallery-item";

      if (hasRealImages) {
        const src = `${show.folder || ""}${show.images[i]}`;
        const imgIndex = lightboxImages.length;
        lightboxImages.push({
          src,
          caption: `${show.title} — Photo ${i + 1}`
        });

        const img = document.createElement("img");
        img.src = src;
        img.alt = `${show.title} photo ${i + 1}`;
        img.loading = "lazy";
        img.addEventListener("click", () => openLightbox(imgIndex, lightboxImages));
        img.onerror = () => {
          item.innerHTML = "";
          item.appendChild(createGalleryPlaceholder(i + 1));
        };
        item.appendChild(img);
      } else {
        item.appendChild(createGalleryPlaceholder(i + 1));
      }

      grid.appendChild(item);
    }

    section.append(showHeading, grid);
    container.appendChild(section);
  });

  setupLightboxControls(lightboxImages);
}

function createGalleryPlaceholder(photoNumber) {
  const box = document.createElement("div");
  box.className = "gallery-placeholder";
  const title = document.createElement("strong");
  title.textContent = `Photo ${photoNumber}`;
  const hint = document.createElement("span");
  hint.textContent = "Add filename in site-data.js";
  box.append(title, hint);
  return box;
}

/* Lightbox popup controls */
let currentLightboxIndex = 0;
let activeLightboxList = [];

function openLightbox(index, list) {
  activeLightboxList = list;
  currentLightboxIndex = index;
  updateLightboxImage();

  const lightbox = document.getElementById("lightbox");
  lightbox.classList.remove("hidden");
  lightbox.setAttribute("aria-hidden", "false");
}

function updateLightboxImage() {
  if (!activeLightboxList.length) return;
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  const entry = activeLightboxList[currentLightboxIndex];
  img.src = entry.src;
  caption.textContent = entry.caption;
}

function setupLightboxControls(list) {
  const lightbox = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  if (!lightbox) return;

  const close = () => {
    lightbox.classList.add("hidden");
    lightbox.setAttribute("aria-hidden", "true");
  };

  closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });

  prevBtn.addEventListener("click", () => {
    if (!activeLightboxList.length) return;
    currentLightboxIndex =
      (currentLightboxIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
    updateLightboxImage();
  });

  nextBtn.addEventListener("click", () => {
    if (!activeLightboxList.length) return;
    currentLightboxIndex = (currentLightboxIndex + 1) % activeLightboxList.length;
    updateLightboxImage();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "ArrowRight") nextBtn.click();
  });
}
