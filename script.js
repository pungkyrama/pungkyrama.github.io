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

// Warticket screenshot filter chips
const filterButtons = document.querySelectorAll(".filter-bar .chip");
const shotCards = document.querySelectorAll("#warticket-gallery .shot-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle("is-active", active);
      other.setAttribute("aria-pressed", String(active));
    });
    shotCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

// Native <dialog> lightbox for Warticket screenshots
const shots = [
  {
    src: "assets/warticket/buyer-hero.webp",
    title: "Buyer Storefront Hero & Search",
    caption: "Public landing page featuring keyword/city search, quick navigation, and upcoming events."
  },
  {
    src: "assets/warticket/buyer-event-detail.webp",
    title: "Event Detail View",
    caption: "Structured schedule, venue card, event description, and sticky ticket picker sidebar."
  },
  {
    src: "assets/warticket/buyer-ticket-tiers.webp",
    title: "Tiered Ticket Selection",
    caption: "Live remaining stock across Early Bird, Regular, and VIP tiers with real-time total calculation."
  },
  {
    src: "assets/warticket/admin-dashboard.webp",
    title: "Admin Sales Dashboard",
    caption: "Paid revenue KPI banner, order status counts, check-in percentage, and per-event quota bars."
  },
  {
    src: "assets/warticket/admin-events.webp",
    title: "Event Management CRUD",
    caption: "Manage schedules, Published vs. Draft status, sold ratios, and quick tier configuration."
  },
  {
    src: "assets/warticket/admin-ticket-types.webp",
    title: "Ticket Tier & Quota Editor",
    caption: "Create and update per-event ticket categories, pricing, quota limits, and remaining stock."
  },
  {
    src: "assets/warticket/admin-orders.webp",
    title: "Transactions & Status Filters",
    caption: "Filter orders by All, Pending, Paid, Expired, or Failed status and search by invoice or email."
  },
  {
    src: "assets/warticket/admin-qr-scanner.webp",
    title: "QR Gate Check-In Scanner",
    caption: "On-site camera QR verification panel paired with a manual ticket code lookup fallback."
  }
];

const lightbox = document.getElementById("lightbox");
const lbTitle = document.getElementById("lightbox-title");
const lbCounter = document.getElementById("lightbox-counter");
const lbImg = document.getElementById("lightbox-img");
const lbCaption = document.getElementById("lightbox-caption");
const lbPrev = document.getElementById("lightbox-prev");
const lbNext = document.getElementById("lightbox-next");
let currentIndex = 0;

function showShot(index) {
  currentIndex = (index + shots.length) % shots.length;
  const item = shots[currentIndex];
  lbTitle.textContent = item.title;
  lbCounter.textContent = `${currentIndex + 1} / ${shots.length}`;
  lbImg.src = item.src;
  lbImg.alt = item.title;
  lbCaption.textContent = item.caption;
}

document.querySelectorAll(".shot-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    showShot(Number(trigger.dataset.index));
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
