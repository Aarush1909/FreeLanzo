import {groups} from "./skills.js";
"use strict";

// Veryo: landing-page navigation and category search.
// Authentication now lives in login.html / signup.html.

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
const navLinks = document.querySelectorAll(".site-nav a[href^='#']");
const categorySearch = document.getElementById("category-search-input");
const heroSearchForm = document.getElementById("hero-search-form");
const heroSearchInput = document.getElementById("hero-search-input");
const categoryCards = Array.from(document.querySelectorAll(".category-card"));
const noResults = document.getElementById("no-results");
for (const card of categoryCards) {
  const skills = groups[canonicalCategory(card)] || [];
  card.dataset.skills = skills.join(" ");
  if (skills.length) {
    const summary = card.querySelector("p");
    summary.dataset.noTranslate = "";
    summary.textContent = skills.join(" · ");
  }
}
const categoryCount = document.getElementById("category-count");
const clearSearch = document.getElementById("clear-search");
function closeMenu() {
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.setAttribute("aria-label", opened ? "Close navigation menu" : "Open navigation menu");
});

navLinks.forEach(link => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 900) closeMenu();
});

document.addEventListener("click", event => {
  if (mainNav.classList.contains("is-open") && !event.target.closest(".site-header")) closeMenu();
});

function normalize(text) {
  return text.toLocaleLowerCase().trim();
}

function filterCategories(searchText) {
  const query = normalize(searchText);
  // Support a two-word search such as "app development" without extra tooling.
  const terms = query.split(/\s+/).filter(Boolean);
  let visibleCount = 0;

  categoryCards.forEach(card => {
    const searchable = normalize(card.dataset.category + " " + card.querySelector("h3").textContent + " " + card.dataset.skills);
    const visible = terms.every(term => searchable.includes(term));
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  noResults.hidden = visibleCount !== 0;
  categoryCount.textContent = query
    ? `Showing ${visibleCount} of ${categoryCards.length} categories`
    : `Showing all ${categoryCards.length} categories`;
}

categorySearch.addEventListener("input", () => filterCategories(categorySearch.value));
heroSearchForm.addEventListener("submit", event => {
  event.preventDefault();
  categorySearch.value = heroSearchInput.value;
  filterCategories(categorySearch.value);
  document.getElementById("categories").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
});
clearSearch.addEventListener("click", () => {
  categorySearch.value = "";
  heroSearchInput.value = "";
  filterCategories("");
  categorySearch.focus();
});


document.getElementById("current-year").textContent = new Date().getFullYear();


// Phase 3.2 guest-safe category navigation.
// This runs as a NORMAL deferred script, independently of Firebase imports.
// Therefore unauthenticated visitors never fall through to dashboard.html
// when the Firebase module is unavailable, slow, or blocked by an extension.
const categoryNotice = document.getElementById("category-auth-notice");
const categoryNoticeHeading = document.getElementById("category-auth-heading");
const categoryNoticeLogin = document.getElementById("category-auth-login");
const categoryNoticeSignup = document.getElementById("category-auth-signup");
const categoryNoticeClose = document.getElementById("category-auth-close");
// Category identity must come from the stable English URL parameter, never
// from translated visible card titles (Hindi/Marathi must work identically).
function canonicalCategory(card) {
  return new URL(card.href, location.href).searchParams.get("category") || "";
}
const allowedCategoryNames = new Set(categoryCards.map(canonicalCategory).filter(Boolean));
const categoryAuthState = { ready: false, signedIn: false, pending: null };

function categoryLink(filename, category) {
  const url = new URL(filename, location.href);
  url.searchParams.set("category", category);
  if (filename === "dashboard.html") url.searchParams.set("view", "explore");
  return url.href;
}

function showCategoryLoginNotice(category) {
  if (!allowedCategoryNames.has(category)) return;
  categoryNoticeHeading.textContent = `Sign up or log in to see ${category} freelancers.`;
  categoryNoticeLogin.href = categoryLink("login.html", category);
  categoryNoticeSignup.href = categoryLink("signup.html", category);
  categoryNotice.hidden = false;
  categoryNotice.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "nearest"
  });
  categoryNoticeHeading.focus({ preventScroll: true });
}

function navigateToCategory(category) {
  if (!allowedCategoryNames.has(category)) return;
  window.location.assign(categoryLink("dashboard.html", category));
}

// The Firebase module only reports whether an authenticated session exists.
// It does NOT control the guest fallback or own the category click listeners.
window.addEventListener("veryo:category-auth-state", event => {
  categoryAuthState.ready = true;
  categoryAuthState.signedIn = event.detail?.signedIn === true;
  if (categoryAuthState.signedIn && categoryAuthState.pending) {
    navigateToCategory(categoryAuthState.pending);
  }
});

categoryCards.forEach(card => card.addEventListener("click", event => {
  // Modified clicks retain the safe home-page fallback in href.
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const category = canonicalCategory(card);
  if (!allowedCategoryNames.has(category)) return;
  categoryAuthState.pending = category;
  if (categoryAuthState.signedIn) navigateToCategory(category);
  else showCategoryLoginNotice(category);
}));

categoryNoticeClose?.addEventListener("click", () => {
  categoryAuthState.pending = null;
  categoryNotice.hidden = true;
});

// Native fallback links and "Open in new tab" lead back to home, not to the
// dashboard router. Signed-in users are routed after Firebase initializes.
const requestedCategoryParams = new URLSearchParams(location.search);
const requestedCategory = requestedCategoryParams.get("category");
if (requestedCategoryParams.get("authNotice") === "1" && allowedCategoryNames.has(requestedCategory)) {
  categoryAuthState.pending = requestedCategory;
  showCategoryLoginNotice(requestedCategory);
}
