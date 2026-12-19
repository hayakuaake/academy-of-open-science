const lessons = {
  foundations: {
    title: "Open science, from the beginning",
    category: "OPEN SCIENCE FOUNDATIONS",
    lead: "A practical introduction to making research more accessible, transparent, and collaborative."
  },
  "reproducible-research": {
    title: "Make your research reproducible",
    category: "RESEARCH PRACTICE",
    lead: "A practical starting point for making your research process understandable and repeatable."
  },
  "open-data": {
    title: "Let your research data travel further",
    category: "TOOLS & DATA",
    lead: "Learn how to document and share research data with context, care, and future reuse in mind."
  },
  "open-access": {
    title: "Make research easier to access",
    category: "RESEARCH PRACTICE",
    lead: "Explore open access and practical ways to help more people read and build on research."
  },
  "research-software": {
    title: "Share research software with confidence",
    category: "TOOLS & DATA",
    lead: "A guide to making research code easier to understand, cite, and reuse."
  },
  community: {
    title: "Build open science together",
    category: "COMMUNITY & COLLABORATION",
    lead: "Explore how thoughtful collaboration and shared knowledge help science welcome more voices."
  }
};

const selectedLesson = lessons[new URLSearchParams(window.location.search).get("subject")] || lessons.foundations;
const lessonTitle = document.querySelector("#lesson-title");
lessonTitle.textContent = selectedLesson.title;
document.querySelector("#lesson-category").textContent = selectedLesson.category;
document.querySelector("#lesson-lead").textContent = selectedLesson.lead;
document.querySelector("#breadcrumb-current").textContent = selectedLesson.title;
document.querySelector("#citation-text").textContent =
  `Academy of Open Science. (2026). ${selectedLesson.title}. AOS Learning Library.`;
document.title = `${selectedLesson.title} — Academy of Open Science`;

const sections = [...document.querySelectorAll(".lesson-section")];
const tocLinks = [...document.querySelectorAll("#table-of-contents a")];
const linkBySection = new Map(tocLinks.map((link) => [link.hash.slice(1), link]));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      tocLinks.forEach((link) => link.classList.toggle("is-active", link === linkBySection.get(entry.target.id)));
    });
  }, { rootMargin: "-15% 0px -70% 0px" });
  sections.forEach((section) => observer.observe(section));
}

tocLinks.forEach((link) => {
  link.addEventListener("click", () => {
    tocLinks.forEach((item) => item.classList.toggle("is-active", item === link));
  });
});

async function copyText(text, statusElement) {
  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      throw new Error("Clipboard access is unavailable in this browser context.");
    }
    await navigator.clipboard.writeText(text);
    statusElement.textContent = "Copied to clipboard.";
  } catch (error) {
    statusElement.textContent = "Copy unavailable. Select the text to copy it manually.";
    console.error("Could not copy learning guide text:", error);
  }
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.copy;
    const status = target === "citation"
      ? document.querySelector(".citation-status")
      : document.querySelector(".copy-status");
    const text = target === "citation"
      ? document.querySelector("#citation-text").textContent
      : document.querySelector("#project-notes").textContent;
    copyText(text.trim(), status);
  });
});
