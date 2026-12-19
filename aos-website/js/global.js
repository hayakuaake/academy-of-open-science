const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(expanded));
    primaryNav.classList.toggle("is-open", expanded);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
  });
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".primary-nav a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.setAttribute("aria-current", "page");
  }
});

const headerCategory = document.querySelector("#header-category");
headerCategory?.addEventListener("change", () => {
  if (!headerCategory.value) return;
  window.location.href = `subjects.html?category=${encodeURIComponent(headerCategory.value)}`;
});

document.querySelectorAll("[data-updates-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(expanded));
    document.querySelector("#updates-popover").hidden = !expanded;
  });
});

document.addEventListener("click", (event) => {
  if (event.target.closest(".header-updates")) return;
  document.querySelectorAll("[data-updates-toggle]").forEach((button) => {
    button.setAttribute("aria-expanded", "false");
  });
  const updatesPopover = document.querySelector("#updates-popover");
  if (updatesPopover) updatesPopover.hidden = true;
});

const searchPages = [
  { title: "Home", detail: "Welcome to AOS", href: "index.html", words: "start academy open science" },
  { title: "Browse subjects", detail: "Find a learning resource", href: "subjects.html", words: "subjects library guides research data" },
  { title: "Open science foundations", detail: "Start with the basics", href: "topic.html?subject=foundations", words: "principles introduction beginner" },
  { title: "Reproducible research", detail: "Practical research guide", href: "topic.html?subject=reproducible-research", words: "methods workflow" },
  { title: "Open data", detail: "Share research data with care", href: "topic.html?subject=open-data", words: "tools datasets" },
  { title: "Contribute", detail: "Help build the open library", href: "contribute.html", words: "write code feedback" },
  { title: "About AOS", detail: "Our mission and values", href: "about.html", words: "mission community" }
];

const searchOverlay = document.createElement("div");
searchOverlay.className = "search-overlay";
searchOverlay.id = "site-search-overlay";
searchOverlay.hidden = true;
searchOverlay.setAttribute("aria-hidden", "true");
searchOverlay.innerHTML = `
  <section class="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-dialog-title">
    <h2 class="sr-only" id="search-dialog-title">Search the Academy</h2>
    <div class="search-dialog-head">
      <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="6.8" cy="6.8" r="4.7"/><path d="m10.3 10.3 3.2 3.2"/></svg>
      <input type="search" id="site-search-input" placeholder="Search pages and learning guides..." autocomplete="off">
      <button type="button" data-close-search aria-label="Close search">Esc</button>
    </div>
    <div class="search-results" id="site-search-results" role="listbox" aria-label="Search suggestions"></div>
    <div class="search-dialog-foot"><span>Navigate with your keyboard</span><span>Ctrl K to open · Esc to close</span></div>
  </section>`;
document.body.append(searchOverlay);

const searchInput = searchOverlay.querySelector("#site-search-input");
const searchResults = searchOverlay.querySelector("#site-search-results");
let previousFocus = null;

function renderSearchResults(query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = searchPages.filter((item) =>
    `${item.title} ${item.detail} ${item.words}`.toLowerCase().includes(normalizedQuery)
  );
  searchResults.replaceChildren();

  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "search-no-results";
    empty.textContent = "No pages found. Press Enter to search all subjects.";
    searchResults.append(empty);
    return matches;
  }

  matches.forEach((item) => {
    const link = document.createElement("a");
    link.href = item.href;
    link.setAttribute("role", "option");
    const title = document.createElement("span");
    const detail = document.createElement("span");
    title.textContent = item.title;
    detail.textContent = item.detail;
    link.append(title, detail);
    searchResults.append(link);
  });
  return matches;
}

function openSearch() {
  previousFocus = document.activeElement;
  searchOverlay.hidden = false;
  searchOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("has-search-open");
  renderSearchResults("");
  searchInput.value = "";
  searchInput.focus();
}

function closeSearch() {
  if (searchOverlay.hidden) return;
  searchOverlay.hidden = true;
  searchOverlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("has-search-open");
  if (previousFocus instanceof HTMLElement) previousFocus.focus();
}

document.querySelectorAll("[data-open-search]").forEach((button) => {
  button.addEventListener("click", openSearch);
});
searchOverlay.querySelector("[data-close-search]").addEventListener("click", closeSearch);
searchOverlay.addEventListener("click", (event) => {
  if (event.target === searchOverlay) closeSearch();
});
searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));
searchInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const matches = renderSearchResults(searchInput.value);
  if (matches.length) {
    window.location.href = matches[0].href;
  } else if (searchInput.value.trim()) {
    window.location.href = `subjects.html?q=${encodeURIComponent(searchInput.value.trim())}`;
  }
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }
  if (event.key === "Escape") {
    closeSearch();
    document.querySelectorAll("[data-updates-toggle]").forEach((button) => {
      button.setAttribute("aria-expanded", "false");
    });
    const updatesPopover = document.querySelector("#updates-popover");
    if (updatesPopover) updatesPopover.hidden = true;
  }
});
