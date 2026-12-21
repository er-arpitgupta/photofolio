const PHOTOS = [
    ["editing1", 399, 300], ["mandala1", 300, 408], ["nature1", 533, 300], ["sunset1", 400, 300],
    ["wildlife1", 836, 627], ["editing2", 400, 533], ["mandala2", 300, 400], ["nature2", 533, 300],
    ["sunset2", 400, 300], ["wildlife2", 627, 836], ["editing3", 400, 300], ["mandala3", 300, 400],
    ["nature3", 533, 300], ["sunset3", 400, 300], ["wildlife3", 1000, 750], ["editing4", 400, 300],
    ["mandala4", 300, 400], ["nature4", 533, 300], ["sunset4", 400, 300], ["wildlife4", 1000, 750],
    ["editing5", 400, 533], ["mandala5", 300, 400], ["nature5", 533, 300], ["sunset5", 400, 300],
    ["wildlife5", 533, 300], ["editing6", 1200, 300], ["nature6", 533, 300], ["sunset6", 400, 300],
    ["wildlife6", 533, 300], ["editing7", 400, 300], ["editing8", 400, 300], ["nature7", 533, 300],
    ["editing9", 400, 300], ["nature8", 533, 300], ["editing10", 627, 836],
];
const CATEGORIES = ["all", "mandala", "sunset", "nature", "editing", "wildlife"];
const THEME_COLORS = { dark: "#0c0c0e", light: "#f6f3ee" };
const SLIDE_INTERVAL = 6000;

const root = document.documentElement;
const header = document.querySelector(".header");
const themeToggle = document.getElementById("themeToggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const filters = document.getElementById("filters");
const gallery = document.getElementById("gallery");
const popup = document.getElementById("popup");
const popupImg = popup.querySelector("img");
const popupCaption = popup.querySelector(".popup-caption");
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".hero-dots button");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const systemLight = matchMedia("(prefers-color-scheme: light)");

const capitalize = (text) => text[0].toUpperCase() + text.slice(1);
const parseName = (name) => {
    const [, category, number] = name.match(/^(\D+)(\d+)$/);
    return { category, number };
};

/* Theme */
function getSavedTheme() {
    try {
        return localStorage.getItem("theme");
    } catch {
        return null;
    }
}

function setTheme(theme, persist) {
    root.dataset.theme = theme;
    themeMeta.content = THEME_COLORS[theme];
    const label = `Switch to ${theme === "dark" ? "light" : "dark"} theme`;
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
    if (persist) {
        try {
            localStorage.setItem("theme", theme);
        } catch {
            /* Storage unavailable (private mode); the theme still applies for this visit. */
        }
    }
}

setTheme(root.dataset.theme === "light" ? "light" : "dark", false);

themeToggle.addEventListener("click", () => {
    const apply = () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
    if (document.startViewTransition && !reduceMotion.matches) document.startViewTransition(apply);
    else apply();
});

systemLight.addEventListener("change", (event) => {
    if (!getSavedTheme()) setTheme(event.matches ? "light" : "dark", false);
});

/* Header */
const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

/* Hero slideshow */
let currentSlide = 0;
let slideTimer;

function showSlide(index) {
    slides[currentSlide].classList.remove("is-active");
    slides[currentSlide].setAttribute("aria-hidden", "true");
    dots[currentSlide].classList.remove("is-active");
    dots[currentSlide].removeAttribute("aria-current");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("is-active");
    slides[currentSlide].removeAttribute("aria-hidden");
    dots[currentSlide].classList.add("is-active");
    dots[currentSlide].setAttribute("aria-current", "true");
}

function startSlideshow() {
    clearInterval(slideTimer);
    if (!reduceMotion.matches && !document.hidden) {
        slideTimer = setInterval(() => showSlide(currentSlide + 1), SLIDE_INTERVAL);
    }
}

dots.forEach((dot, index) =>
    dot.addEventListener("click", () => {
        showSlide(index);
        startSlideshow();
    })
);
document.addEventListener("visibilitychange", startSlideshow);
reduceMotion.addEventListener("change", startSlideshow);
startSlideshow();

/* Gallery */
function renderFilters() {
    const counts = { all: PHOTOS.length };
    PHOTOS.forEach(([name]) => {
        const { category } = parseName(name);
        counts[category] = (counts[category] || 0) + 1;
    });

    filters.innerHTML = CATEGORIES.map((category) => {
        const isActive = category === "all";
        return `<button type="button" class="chip${isActive ? " is-active" : ""}" data-filter="${category}" aria-pressed="${isActive}">
            ${capitalize(category)}<span class="chip-count">${counts[category] || 0}</span>
        </button>`;
    }).join("");
}

function renderGallery() {
    gallery.innerHTML = PHOTOS.map(([name, width, height]) => {
        const { category, number } = parseName(name);
        const label = `${capitalize(category)} photo ${number}`;
        return `<button type="button" class="photo" data-category="${category}" data-name="${name}" aria-label="Open ${label}">
            <img src="images/low_images/${name}.jpg" alt="${label}" width="${width}" height="${height}" loading="lazy" decoding="async">
            <span class="photo-caption" aria-hidden="true">
                <span>${capitalize(category)}</span><span>${number.padStart(2, "0")}</span>
            </span>
        </button>`;
    }).join("");
}

function applyFilter(filter) {
    filters.querySelectorAll(".chip").forEach((chip) => {
        const isActive = chip.dataset.filter === filter;
        chip.classList.toggle("is-active", isActive);
        chip.setAttribute("aria-pressed", isActive);
    });
    gallery.querySelectorAll(".photo").forEach((photo) => {
        photo.hidden = filter !== "all" && photo.dataset.category !== filter;
    });
}

renderFilters();
renderGallery();

filters.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (chip) applyFilter(chip.dataset.filter);
});

/* Lightbox */
function openPopup(photo) {
    const { category, number } = parseName(photo.dataset.name);
    popupImg.classList.remove("loaded");
    popupImg.alt = photo.querySelector("img").alt;
    popupImg.src = `images/high_images/${photo.dataset.name}.jpg`;
    if (popupImg.complete) popupImg.classList.add("loaded");
    popupCaption.textContent = `${capitalize(category)} · ${number.padStart(2, "0")}`;
    popup.showModal();
}

function closePopup() {
    popup.close();
}

gallery.addEventListener("click", (event) => {
    const photo = event.target.closest(".photo");
    if (photo) openPopup(photo);
});

// Reveal the full-size image only once it has loaded, so the previous one never flashes.
popupImg.addEventListener("load", () => popupImg.classList.add("loaded"));
popupImg.addEventListener("error", () => popupImg.classList.add("loaded"));

popup.querySelector(".popup-close").addEventListener("click", closePopup);
popup.addEventListener("click", (event) => {
    if (event.target === popup || event.target.classList.contains("popup-figure")) closePopup();
});
popup.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        event.preventDefault();
        closePopup();
    }
});
popup.addEventListener("close", () => popupImg.removeAttribute("src"));

document.getElementById("year").textContent = new Date().getFullYear();
