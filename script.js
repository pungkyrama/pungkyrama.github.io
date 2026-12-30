// Two-state color-scheme toggle honoring system default when matching OS preference
const metaScheme = document.querySelector('meta[name="color-scheme"]');
const themeToggle = document.getElementById("theme-toggle");
const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");

function getRenderedScheme() {
  const current = metaScheme?.content;
  if (current === "light" || current === "dark") return current;
  return darkMedia.matches ? "dark" : "light";
}

function applyScheme(value) {
  if (!metaScheme) return;
  metaScheme.content = value === "light" || value === "dark" ? value : "light dark";
}

themeToggle?.addEventListener("click", () => {
  const target = getRenderedScheme() === "dark" ? "light" : "dark";
  const systemScheme = darkMedia.matches ? "dark" : "light";
  try {
    if (target === systemScheme) {
      localStorage.removeItem("color-scheme");
      applyScheme("light dark");
    } else {
      localStorage.setItem("color-scheme", target);
      applyScheme(target);
    }
  } catch {
    applyScheme(target);
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === "color-scheme") {
    applyScheme(event.newValue ?? "light dark");
  }
});

// Screenshot galleries: filter chips, and wide cards so that every row stays full
const visibleCards = (gallery) => [...gallery.querySelectorAll(".shot-card:not([hidden])")];

function arrange(gallery) {
  const cards = visibleCards(gallery);
  const wide = [0, 4, 2][cards.length % 3];
  cards.forEach((card, index) => card.classList.toggle("is-wide", index < wide));
}

document.querySelectorAll(".gallery").forEach((gallery) => {
  const chips = gallery.querySelectorAll(".chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const { filter } = chip.dataset;
      chips.forEach((other) => {
        const active = other === chip;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      gallery.querySelectorAll(".shot-card").forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
      arrange(gallery);
    });
  });
});

// Native <dialog> lightbox, filled from the visible cards of the gallery that was clicked
const lightbox = document.getElementById("lightbox");
const lbTitle = document.getElementById("lightbox-title");
const lbCounter = document.getElementById("lightbox-counter");
const lbImg = document.getElementById("lightbox-img");
const lbCaption = document.getElementById("lightbox-caption");
const lbPrev = document.getElementById("lightbox-prev");
const lbNext = document.getElementById("lightbox-next");
let shots = [];
let currentIndex = 0;

function showShot(index) {
  currentIndex = (index + shots.length) % shots.length;
  const card = shots[currentIndex];
  lbTitle.textContent = card.querySelector("h4").textContent;
  lbCounter.textContent = `${currentIndex + 1} / ${shots.length}`;
  lbImg.src = card.querySelector(".shot-trigger").dataset.full;
  lbImg.alt = card.querySelector("img").alt;
  lbCaption.textContent = card.querySelector("p").textContent;
}

document.querySelectorAll(".shot-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const card = trigger.closest(".shot-card");
    shots = visibleCards(card.closest(".gallery"));
    showShot(shots.indexOf(card));
    lightbox?.showModal();
  });
});

lbPrev?.addEventListener("click", () => showShot(currentIndex - 1));
lbNext?.addEventListener("click", () => showShot(currentIndex + 1));

lightbox?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showShot(currentIndex - 1);
  if (event.key === "ArrowRight") showShot(currentIndex + 1);
});

lightbox?.addEventListener("close", () => {
  lightbox.returnValue = "";
});

// Fallback light-dismiss for browsers without native <dialog closedby="any">
if (lightbox && !("closedBy" in HTMLDialogElement.prototype)) {
  const outside = (event) => {
    const rect = lightbox.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };
  let pressedOutside = false;
  lightbox.addEventListener("pointerdown", (event) => {
    pressedOutside = outside(event);
  });
  lightbox.addEventListener("pointerup", (event) => {
    if (pressedOutside && outside(event)) lightbox.close();
  });
}
