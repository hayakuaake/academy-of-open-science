const subjectSearch = document.querySelector("#subject-search");
const subjectCards = [...document.querySelectorAll(".subject-card")];
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const countLabel = document.querySelector("#result-count");
const noSubjects = document.querySelector("#no-subjects");
const wishlistNotice = document.querySelector("#wishlist-notice");
const wishlistKey = "aos-wishlist";
let wishlist = new Set();
let storageAvailable = true;
let selectedFilter = "all";

try {
  const savedSubjects = JSON.parse(localStorage.getItem(wishlistKey) || "[]");
  if (Array.isArray(savedSubjects)) {
    wishlist = new Set(savedSubjects.filter((subjectId) => typeof subjectId === "string"));
  }
} catch (error) {
  storageAvailable = false;
  wishlistNotice.hidden = false;
  wishlistNotice.textContent = "Wishlist storage is unavailable in this browser; saved subjects will not persist after you leave.";
  console.error("Could not read the AOS wishlist:", error);
}

function filterSubjects() {
  const query = subjectSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  subjectCards.forEach((card) => {
    const matchesText = card.dataset.search.includes(query);
    const matchesFilter = selectedFilter === "all"
      || (selectedFilter === "wishlist" ? wishlist.has(card.dataset.subjectId) : card.dataset.category === selectedFilter);
    const visible = matchesText && matchesFilter;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  countLabel.textContent = `${String(visibleCount).padStart(2, "0")} ${visibleCount === 1 ? "subject" : "subjects"}`;
  noSubjects.hidden = visibleCount > 0;
  noSubjects.textContent = selectedFilter === "wishlist" && !visibleCount
    ? "Your wishlist is empty. Save a subject to keep it close."
    : "No subjects match your search. Try another keyword or category.";
}

subjectSearch.addEventListener("input", filterSubjects);
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("is-active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    filterSubjects();
  });
});

document.querySelectorAll("[data-save-subject]").forEach((button) => {
  const card = button.closest(".subject-card");
  const subjectId = card.dataset.subjectId;
  const title = card.querySelector("h3").textContent;
  button.setAttribute("aria-pressed", String(wishlist.has(subjectId)));

  button.addEventListener("click", () => {
    if (wishlist.has(subjectId)) {
      wishlist.delete(subjectId);
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", `Save ${title} to wishlist`);
    } else {
      wishlist.add(subjectId);
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", `Remove ${title} from wishlist`);
    }

    if (storageAvailable) {
      try {
        localStorage.setItem(wishlistKey, JSON.stringify([...wishlist]));
      } catch (error) {
        storageAvailable = false;
        wishlistNotice.hidden = false;
        wishlistNotice.textContent = "Wishlist storage is unavailable in this browser; saved subjects will not persist after you leave.";
        console.error("Could not save the AOS wishlist:", error);
      }
    }
    filterSubjects();
  });
});

const params = new URLSearchParams(window.location.search);
const requestedCategory = params.get("category");
const initialWishlist = params.get("wishlist") === "1";
if (initialWishlist) {
  selectedFilter = "wishlist";
} else if (filterButtons.some((button) => button.dataset.filter === requestedCategory)) {
  selectedFilter = requestedCategory;
}

filterButtons.forEach((button) => {
  const active = button.dataset.filter === selectedFilter;
  button.classList.toggle("is-active", active);
  button.setAttribute("aria-pressed", String(active));
});

const initialQuery = params.get("q");
if (initialQuery) {
  subjectSearch.value = initialQuery;
}
filterSubjects();
