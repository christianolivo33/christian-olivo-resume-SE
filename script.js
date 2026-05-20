const themeToggle = document.getElementById("themeToggle");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section");
const timelineButtons = document.querySelectorAll(".timeline-item");
const timelineDetails = document.querySelectorAll(".timeline-detail");

const setTheme = (theme) => {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("resumeTheme", theme);
};

const storedTheme = localStorage.getItem("resumeTheme");
if (storedTheme) {
  setTheme(storedTheme);
} else {
  const defaultTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  setTheme(defaultTheme);
}

themeToggle.addEventListener("click", () => {
  setTheme(document.body.classList.contains("dark") ? "light" : "dark");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);

document
  .querySelectorAll(".reveal")
  .forEach((item) => revealObserver.observe(item));

const highlightNav = () => {
  let activeSection = sections[0];
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.35) {
      activeSection = section;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      link.getAttribute("href") === `#${activeSection.id}`,
      true,
    );
    link.classList.toggle(
      link.getAttribute("href") !== `#${activeSection.id}`,
      false,
    );
  });
};

window.addEventListener("scroll", highlightNav);
window.addEventListener("load", highlightNav);

const setActiveTimeline = (id) => {
  timelineButtons.forEach((button) =>
    button.classList.toggle("active", button.dataset.detail === id),
  );
  timelineDetails.forEach((detail) =>
    detail.classList.toggle("hidden", detail.id !== id),
  );
};

timelineButtons.forEach((button) => {
  button.addEventListener("click", () =>
    setActiveTimeline(button.dataset.detail),
  );
});

setActiveTimeline("detail-1");
