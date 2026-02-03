const stages = ["sun", "sprout", "almond", "flavour", "content"];

const stageEls = Array.from(document.querySelectorAll(".entry-stage"));
let stageIndex = 0;

const advanceStage = () => {
  stageEls.forEach((el) => el.classList.remove("active"));
  const current = stageEls.find((el) => el.dataset.stage === stages[stageIndex]);
  if (current) current.classList.add("active");
  stageIndex = (stageIndex + 1) % stages.length;
};

if (stageEls.length) {
  advanceStage();
  setInterval(advanceStage, 2200);
}

const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

revealEls.forEach((el) => observer.observe(el));

const rotatingHeadlines = document.querySelectorAll("[data-rotate]");
rotatingHeadlines.forEach((el) => {
  const words = el.dataset.rotate.split("|");
  let index = 0;
  setInterval(() => {
    index = (index + 1) % words.length;
    el.textContent = words[index];
  }, 2200);
});

const navLinks = document.querySelectorAll("a[data-page-link]");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.add("fade-out");
  });
});

window.addEventListener("pageshow", () => {
  document.body.classList.remove("fade-out");
});
