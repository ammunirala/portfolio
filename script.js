// Elements
const themeToggle = document.getElementById("themeToggle");
const typewriterRole = document.getElementById("typewriterRole");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("[data-section]");
const projectGrid = document.getElementById("projectGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const scrollTopBtn = document.getElementById("scrollTopBtn");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const yearSpan = document.getElementById("yearSpan");

// ========== YEAR ==========
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ========== THEME ==========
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

themeToggle.addEventListener("click", () => {
  const current = document.body.classList.contains("light") ? "light" : "dark";
  setTheme(current === "light" ? "dark" : "light");
});

// ========== TYPEWRITER ==========
const roles = [
  "clean and scalable web apps.",
  "full stack solutions.",
  "AI-powered features.",
  "real-world problem solving code."
];

let roleIndex = 0;
let charIndex = 0;

function typeWriter() {
  if (!typewriterRole) return;

  const currentRole = roles[roleIndex];
  if (charIndex <= currentRole.length) {
    typewriterRole.textContent = currentRole.slice(0, charIndex);
    charIndex++;
    setTimeout(typeWriter, 80);
  } else {
    setTimeout(() => {
      charIndex = 0;
      roleIndex = (roleIndex + 1) % roles.length;
      typeWriter();
    }, 1500);
  }
}
typeWriter();

// ========== PROJECTS ==========
const projects = [
  {
    title: "AI Face Detection Attendance System",
    tag: "AI / Full Stack",
    type: "ai",
    description:
      "Smart attendance system using face recognition for classrooms.",
    tech: "Python, OpenCV, Flask, MongoDB",
    github: "#",
    live: ""
  },
  {
    title: "E-Commerce Website",
    tag: "Full Stack",
    type: "fullstack",
    description:
      "End-to-end e-commerce platform with product listing, cart & checkout.",
    tech: "HTML, CSS, JavaScript, Node.js, Express, MongoDB",
    github: "#",
    live: ""
  },
  {
    title: "Amazon Clone UI",
    tag: "Frontend",
    type: "frontend",
    description:
      "Responsive Amazon-like homepage with product cards and navbar.",
    tech: "HTML, CSS, JavaScript",
    github: "#",
    live: ""
  },
  {
    title: "Personal Portfolio Website",
    tag: "Frontend",
    type: "frontend",
    description:
      "This portfolio website showcasing my skills, projects and journey.",
    tech: "HTML, CSS, JavaScript",
    github: "https://github.com/ammunirala/portfolio",
    live: "https://ammunirala.github.io/portfolio/"
  },
  {
    title: "Smart To-Do App",
    tag: "Frontend",
    type: "frontend",
    description:
      "Feature-rich to-do app with filters, priority, due dates and localStorage.",
    tech: "HTML, CSS, JavaScript",
    github: "https://github.com/ammunirala/todo-app",
    live: ""
  }
];

function renderProjects(filter = "all") {
  if (!projectGrid) return;
  projectGrid.innerHTML = "";

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((project) => project.type === filter);

  filtered.forEach((project) => {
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

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.getAttribute("data-filter");
    renderProjects(filter);
  });
});

// ========== NAV ACTIVE ON SCROLL + SMOOTH SCROLL ==========
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      const top = target.offsetTop - 70;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY;

  sections.forEach((section) => {
    const top = section.offsetTop - 90;
    const bottom = top + section.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      const id = section.getAttribute("id");
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${id}`
        );
      });
    }
  });

  if (scrollPos > 300) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
});

// ========== SCROLL TO TOP ==========
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ========== REVEAL ON SCROLL ==========
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));

// ========== CONTACT FORM (FRONTEND ONLY) ==========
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

    formStatus.textContent =
      "Thank you! This is a demo form – your message is noted.";
    formStatus.style.color = "#22c55e";
    contactForm.reset();

    setTimeout(() => {
      formStatus.textContent = "";
    }, 3000);
  });
}
