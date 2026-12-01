// ==========================================================
// Portfolio: Jayasri Selvam
// ----------------------------------------------------------
// EDIT THIS SECTION: your links and projects live here.
// ==========================================================

const CONFIG = {
  email: "jayasriselvamtpa@gmail.com",
  linkedin: "https://www.linkedin.com/in/jayasri-selvam-2a85a82a6", // update if you change your custom URL
  github: "https://github.com/jayasriselvam",
};

// Words that cycle in the hero heading
const ROLES = ["Java Full Stack Developer", "Spring Boot Developer", "Frontend Developer", "Problem Solver"];

const SKILLS = [
  {
    title: "Back-end",
    icon: "bi-server",
    items: ["Java", "OOP", "Spring Boot", "REST APIs", "JDBC", "Hibernate / JPA"],
  },
  {
    title: "Front-end",
    icon: "bi-window-sidebar",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap 5", "Responsive Design", "Chart.js"],
  },
  {
    title: "Database & Tools",
    icon: "bi-database",
    items: ["PostgreSQL", "MySQL", "SQL", "Git", "GitHub", "VS Code", "Postman"],
  },
];

// To use real screenshots: save them in an "images" folder and set image: "images/weather.png"
const PROJECTS = [
  {
    title: "Weather Dashboard",
    icon: "bi-cloud-sun",
    gradient: "linear-gradient(135deg, #0d6efd, #48cae4)",
    image: "",
    description: "Live weather and a 5-day forecast for any city in the world, with location detection.",
    features: [
      "Chains two REST APIs with async/await (city → coordinates → weather)",
      "Geolocation, °C/°F switch, dark mode",
      "Recent searches saved with localStorage",
    ],
    tags: ["JavaScript", "REST API", "Bootstrap"],
    live: "https://jayasriselvam.github.io/Weather/",
    code: "https://github.com/jayasriselvam/Weather",
  },
  {
    title: "Expense Tracker",
    icon: "bi-wallet2",
    gradient: "linear-gradient(135deg, #198754, #20c997)",
    image: "",
    description: "Track daily spending, set a monthly budget and see where the money goes.",
    features: [
      "Add, edit, delete with undo, plus search, filter and sort",
      "Category and 6-month trend charts with Chart.js",
      "Budget progress bar and CSV export",
    ],
    tags: ["JavaScript", "Chart.js", "Bootstrap"],
    live: "https://jayasriselvam.github.io/Expense-Tracker/",
    code: "https://github.com/jayasriselvam/Expense-Tracker",
  },
  {
    title: "XOXO Game",
    icon: "bi-grid-3x3-gap",
    gradient: "linear-gradient(135deg, #5b4bff, #e8590c)",
    image: "",
    description: "Tic-tac-toe with 2-player and vs-computer modes, including an unbeatable AI.",
    features: [
      "Hard mode uses the minimax algorithm and never loses",
      "Tested across all 642 possible games",
      "Undo, keyboard controls, scores and sound",
    ],
    tags: ["JavaScript", "Algorithms", "CSS Grid"],
    live: "https://jayasriselvam.github.io/XOXO-game/",
    code: "https://github.com/jayasriselvam/XOXO-game",
  },
];

// ==========================================================
// You don't need to edit below this line
// ==========================================================

const $ = (id) => document.getElementById(id);

// ---------- Storage helpers ----------

function load(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore
  }
}

// ---------- Build a DOM element safely ----------

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// ---------- Links ----------

function fillLinks() {
  document.querySelectorAll(".js-email").forEach((a) => (a.href = `mailto:${CONFIG.email}`));
  document.querySelectorAll(".js-email-text").forEach((s) => (s.textContent = CONFIG.email));
  document.querySelectorAll(".js-linkedin").forEach((a) => (a.href = CONFIG.linkedin));

  const hasGithub = !CONFIG.github.includes("YOUR-GITHUB-USERNAME");
  document.querySelectorAll(".js-github").forEach((a) => {
    if (hasGithub) a.href = CONFIG.github;
    else a.classList.add("d-none"); // hide until you add your username
  });
}

// ---------- Skills ----------

function renderSkills() {
  const grid = $("skillsGrid");
  SKILLS.forEach((group) => {
    const col = el("div", "col-md-6 col-lg-4 reveal");
    const card = el("div", "skill-card");
    const icon = el("span", "skill-icon");
    icon.appendChild(el("i", `bi ${group.icon}`));
    card.append(icon, el("h3", "h5 fw-semibold mb-3", group.title));
    group.items.forEach((item) => card.appendChild(el("span", "skill-tag", item)));
    col.appendChild(card);
    grid.appendChild(col);
  });
}

// ---------- Projects ----------

function linkButton(url, label, iconClass, style) {
  const a = el("a", `btn btn-sm ${style}`);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  a.append(el("i", `bi ${iconClass}`), ` ${label}`);
  return a;
}

function renderProjects() {
  const grid = $("projectsGrid");

  PROJECTS.forEach((p) => {
    const col = el("div", "col-md-6 col-lg-4 reveal");
    const card = el("article", "project-card");

    // Thumbnail: screenshot if provided, otherwise a coloured icon
    const thumb = el("div", "project-thumb");
    thumb.style.background = p.gradient;
    thumb.appendChild(el("i", `bi ${p.icon} thumb-icon`));
    if (p.image) {
      const img = el("img");
      img.src = p.image;
      img.alt = `${p.title} screenshot`;
      img.loading = "lazy";
      img.onerror = () => img.remove(); // fall back to the icon if the file is missing
      thumb.appendChild(img);
    }

    const body = el("div", "p-4 d-flex flex-column flex-grow-1");
    const tags = el("div", "d-flex flex-wrap gap-1 mb-2");
    p.tags.forEach((t) => tags.appendChild(el("span", "project-tag", t)));

    const list = el("ul", "project-features small text-body-secondary");
    p.features.forEach((f) => list.appendChild(el("li", "", f)));

    const actions = el("div", "d-flex gap-2 mt-auto");
    if (p.live) actions.appendChild(linkButton(p.live, "Live demo", "bi-box-arrow-up-right", "btn-accent"));
    if (p.code) actions.appendChild(linkButton(p.code, "Code", "bi-github", "btn-outline-secondary"));
    if (!p.live && !p.code) actions.appendChild(el("span", "small text-body-secondary fst-italic", "Links coming soon"));

    body.append(
      tags,
      el("h3", "h5 fw-semibold", p.title),
      el("p", "text-body-secondary", p.description),
      list,
      actions
    );
    card.append(thumb, body);
    col.appendChild(card);
    grid.appendChild(col);
  });
}

// ---------- Typing effect in the hero ----------

function startTyping() {
  const target = $("typedText");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let roleIndex = 0;
  let charIndex = ROLES[0].length;
  let deleting = true;

  function tick() {
    const word = ROLES[roleIndex];
    charIndex += deleting ? -1 : 1;
    target.textContent = word.slice(0, charIndex);

    let delay = deleting ? 45 : 90;
    if (!deleting && charIndex === word.length) {
      delay = 1800;            // pause on the full word
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % ROLES.length;
      delay = 300;
    }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 2000);
}

// ---------- Scroll effects ----------

function setupScrollEffects() {
  const nav = $("mainNav");
  const backToTop = $("backToTop");

  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 30);
    backToTop.classList.toggle("show", window.scrollY > 500);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

  // Fade sections in as they scroll into view
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));

  // Close the mobile menu after tapping a link
  document.querySelectorAll("#navLinks .nav-link").forEach((link) =>
    link.addEventListener("click", () => {
      const menu = $("navLinks");
      if (menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    }));
}

// ---------- Photo / resume ----------

function setupAvatar() {
  const img = $("avatarImg");
  const initials = $("avatarInitials");
  const showPhoto = () => {
    img.classList.remove("d-none");
    initials.classList.add("d-none");
  };
  if (img.complete && img.naturalWidth > 0) showPhoto();
  else img.addEventListener("load", showPhoto);
}

// ---------- Contact form (opens the visitor's email app) ----------

function setupContactForm() {
  const form = $("contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    ["cName", "cMessage"].forEach((id) => ($(id).value = $(id).value.trim()));
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    const name = $("cName").value;
    const email = $("cEmail").value.trim();
    const message = $("cMessage").value;
    const subject = `Portfolio enquiry from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;

    window.location.href =
      `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.reset();
    form.classList.remove("was-validated");
  });
}

// ---------- Theme ----------

function applyTheme(theme) {
  document.documentElement.setAttribute("data-bs-theme", theme);
  $("themeToggle").innerHTML = theme === "dark" ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
}

function setupTheme() {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(load("theme", prefersDark ? "dark" : "light"));
  $("themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    save("theme", next);
    applyTheme(next);
  });
}

// ---------- Start ----------

$("year").textContent = new Date().getFullYear();
setupTheme();
fillLinks();
renderSkills();
renderProjects();
setupAvatar();
setupContactForm();
setupScrollEffects();
startTyping();
