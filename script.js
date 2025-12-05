// ========== TYPEWRITER EFFECT FOR ROLES ==========
const roles = [
  "clean and scalable web apps.",
  "AI-powered solutions.",
  "full stack projects.",
  "real-world problem solving code."
];

let roleIndex = 0;
let charIndex = 0;
const roleTextEl = document.getElementById("roleText");

function typeRole() {
  if (!roleTextEl) return;

  if (charIndex <= roles[roleIndex].length) {
    roleTextEl.textContent = roles[roleIndex].slice(0, charIndex);
    charIndex++;
    setTimeout(typeRole, 80);
  } else {
    setTimeout(() => {
      charIndex = 0;
      roleIndex = (roleIndex + 1) % roles.length;
      typeRole();
    }, 1500);
  }
}

typeRole();

// ========== NAV ACTIVE LINK ON SCROLL ==========
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ========== SMOOTH SCROLL (extra handle for old browsers) ==========
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: "smooth"
      });
    }
  });
});

// ========== PROJECTS DATA + FILTER ==========
const projects = [
  {
    title: "AI Face Detection Attendance System",
    tag: "AI / Full Stack",
    type: "ai",
    description: "Smart face-recognition system that automates student attendance in real time.",
    tech: "Python, OpenCV, Flask, MongoDB",
    github: "#",
    live: ""
  },
  {
    title: "E-Commerce Website",
    tag: "Full Stack",
    type: "fullstack",
    description: "End-to-end e-commerce platform with product listing, cart and checkout.",
    tech: "HTML, CSS, JavaScript, Node.js, Express, MongoDB",
    github: "#",
    live: ""
  },
  {
    title: "Amazon Clone",
    tag: "Frontend",
    type: "frontend",
    description: "Responsive Amazon-style homepage with product cards and modern layout.",
    tech: "HTML, CSS, JavaScript",
    github: "#",
    live: ""
  },
  {
    title: "Portfolio Website",
    tag: "Frontend",
    type: "frontend",
    description: "Personal portfolio showcasing skills, projects and contact details.",
    tech: "HTML, CSS, JavaScript",
    github: "#",
    live: ""
  }
];

const projectGrid = document.getElementById("projectGrid");

function renderProjects(filter = "all") {
  if (!projectGrid) return;
  projectGrid.innerHTML = "";

  const filtered = filter === "all"
    ? projects
    : projects.filter(p => p.type === filter);

  filtered.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";

    card.innerHTML = `
      <div class="project-tag">${project.tag}</div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <p><strong>Tech:</strong> ${project.tech}</p>
      <div class="project-links">
        ${project.github ? `<a href="${project.github}" target="_blank">GitHub</a>` : ""}
        ${project.live ? `<a href="${project.live}" target="_blank">Live Demo</a>` : ""}
      </div>
    `;

    projectGrid.appendChild(card);
  });
}

renderProjects();

const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.getAttribute("data-filter");
    renderProjects(filter);
  });
});

// ========== CONTACT FORM FAKE SUBMIT + VALIDATION ==========
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please fill all fields properly.";
      formStatus.style.color = "#f97316";
      return;
    }

    formStatus.textContent = "Thanks! Your message is noted (demo form).";
    formStatus.style.color = "#22c55e";

    contactForm.reset();
  });
}

// ========== SCROLL TO TOP BUTTON ==========
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ========== THEME TOGGLE (LIGHT / DARK) ==========
const themeToggle = document.getElementById("themeToggle");

function setTheme(theme) {
  if (theme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "☀️";
  } else {
    document.body.classList.remove("light");
    themeToggle.textContent = "🌙";
  }
  localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme") || "dark";
setTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.body.classList.contains("light") ? "light" : "dark";
    setTheme(current === "light" ? "dark" : "light");
  });
}

// ========== DOWNLOAD RESUME BUTTON (PLACEHOLDER LINK) ==========
const downloadBtn = document.getElementById("downloadResumeBtn");
if (downloadBtn) {
  // Jab tu resume ko kisi drive / portfolio pe upload kare, yahan link daal dena
  downloadBtn.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Resume download link abhi placeholder hai. Jab tu PDF host karega, yahan actual link daal dena. 🙂");
  });
}
