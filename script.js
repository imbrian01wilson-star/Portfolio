const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const navLinksLi = document.querySelectorAll(".nav-links li a");

const projects = document.querySelectorAll(".project");
const showMore = document.querySelector(".show-more");
const showLess = document.querySelector(".show-less");

const totalProjects = projects.length;
let visible = windowWidth();

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("rotate");

  if (getComputedStyle(navLinks).display === "none") {
    navLinks.style.display = "flex";
    setTimeout(() => navLinks.classList.add("active"), 1);
  } else {
    setTimeout(() => (navLinks.style.display = "none"), 290);
    navLinks.classList.remove("active");
  }
});

navLinksLi.forEach((li) => {
  li.addEventListener("click", () => {
    navLinksLi.forEach((item) => (item.style.color = "var(--text)"));
    li.style.color = "#946cf9";
  });
});

function windowWidth() {
  const width = window.innerWidth;

  if (width < 769 && width > 639) return 2;
  if (width < 640) return 1;
  return 3;
}

function updateView() {
  projects.forEach((project, index) => {
    if (index < visible) {
      project.style.display = "flex";
      setTimeout(() => project.classList.add("show"), 100);
    } else {
      project.classList.remove("show");
      setTimeout(() => (project.style.display = "none"), 200);
    }
  });

  showMore.style.display = visible >= totalProjects ? "none" : "inline-block";
  showLess.style.display =
    visible >= totalProjects && windowWidth() <= 2 ? "inline-block" : "none";
}

updateView();

showMore.addEventListener("click", () => {
  visible += 1;

  if (visible > totalProjects) visible = totalProjects;
  updateView();
});

showLess.addEventListener("click", () => {
  if (windowWidth() === 3) {
    visible = 3;
  } else if (windowWidth() === 2) {
    visible = 2;
  } else {
    visible = 1;
  }

  updateView();
});

window.addEventListener("resize", () => {
  navLinks.style.display = windowWidth() === 3 ? "flex" : "none";

  if (hamburger.classList[1] === "rotate" && windowWidth() !== 3) {
    navLinks.style.display = "flex";
  }

  updateView();
});

const darkMoodBtn = document.querySelector(".dark-mood");
const root = document.documentElement;

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  root.classList.add("dark");
}

darkMoodBtn.addEventListener("click", () => {
  root.classList.toggle("dark");

  if (root.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
