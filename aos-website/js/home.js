const quickSearch = document.querySelector("#quick-search");

quickSearch.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = new FormData(quickSearch).get("q").toString().trim();
  const destination = new URL("subjects.html", window.location.href);
  if (query) destination.searchParams.set("q", query);
  window.location.href = destination.href;
});
