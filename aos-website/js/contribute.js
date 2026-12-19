const tabButtons = [...document.querySelectorAll("[data-tab]")];
const tabPanels = [...document.querySelectorAll("[data-panel]")];

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedTab = button.dataset.tab;
    tabButtons.forEach((tab) => {
      const selected = tab.dataset.tab === selectedTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    tabPanels.forEach((panel) => {
      panel.hidden = panel.dataset.panel !== selectedTab;
    });
  });
});

const checklist = document.querySelector("#contribution-checklist");
const checklistProgress = document.querySelector("#checklist-progress");
const checklistItems = [...checklist.querySelectorAll('input[type="checkbox"]')];

function updateChecklistProgress() {
  const completed = checklistItems.filter((item) => item.checked).length;
  checklistProgress.textContent = `${completed} of ${checklistItems.length} complete`;
}

checklist.addEventListener("change", updateChecklistProgress);
