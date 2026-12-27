/* ==========================================================================
   Charan Dattu Dosetty — Portfolio Interactivity & Verified Project Data
   ========================================================================== */

const PROJECTS = [
    {
        id: "hiretrack",
        category: "fullstack",
        typeLabel: "Full-Stack MERN",
        title: "HireTrack – Student Placement Management System",
        summary: "A full-stack MERN application designed to simplify campus placement activities by connecting students and administrators through a centralized placement management platform.",
        overview: "HireTrack centralizes campus recruitment workflows for students and placement administrators. It replaces fragmented spreadsheets and manual notices with role-gated portals, eligibility-based job discovery, application status audit trails, and interview scheduling.",
        problem: "Campus placement teams and students often struggle with scattered job announcements, manual eligibility checks, opaque application statuses, and uncoordinated interview schedules.",
        solution: "Built a decoupled React + Vite + Tailwind CSS SPA backed by an Express.js + Mongoose REST API and MongoDB Atlas, enforcing JWT authentication, Role-Based Access Control (Student/Admin), and transactional profile and status updates.",
        tech: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Tailwind CSS", "JWT", "REST APIs"],
        features: [
            "Student and Admin authentication with JWT and Role-Based Access Control",
            "Job browsing, searching, and filtering with eligibility-based applications",
            "Application tracking with immutable status history audit trails",
            "Interview scheduling and management with IST schedule tracking",
            "Transactional student profile management and admin student directory",
            "Admin analytics dashboard backed by MongoDB aggregation pipelines"
        ],
        responsibilities: [
            "Full-stack development across React frontend and Node.js/Express backend",
            "Implemented JWT authentication, role-based middleware, and REST API integration",
            "Designed Mongoose schemas, MongoDB Atlas queries, and automated integration tests"
        ],
        roleShort: "Full-stack development, authentication, REST API integration, database operations, and testing.",
        architecture: ["React + Tailwind SPA", "REST API (JWT + RBAC)", "Express.js Controllers", "MongoDB Atlas (Mongoose)"],
        github: "https://github.com/charanroyal00/hiretech",
        live: "https://hiretech-psi.vercel.app",
        notice: null
    },
    {
        id: "learnova",
        category: "ai",
        typeLabel: "Final-Year Project & Research",
        title: "Learnova – Intelligent Personalized Learning and Academic Support Platform",
        summary: "An academic final-year project combining a MERN-stack learning platform with prerequisite-aware adaptive quizzes, BM25 RAG tutoring, and an independent ML performance prediction study.",
        overview: "Learnova is a role-based learning platform integrating assessment-informed mastery estimation, prerequisite DAG learning paths, course-isolated BM25 retrieval tutoring, and adaptive study planning, accompanied by an IEEE conference paper.",
        problem: "Traditional Learning Management Systems deliver static content in a fixed sequence without modeling individual topic mastery, prerequisite readiness, or course-grounded academic assistance.",
        solution: "Built a three-tier architecture: a React 18 + Tailwind SPA, a Node.js/Express learning-intelligence backend on MongoDB Atlas (with BM25 retrieval, mastery decay, and study planner), and a separate Python FastAPI + scikit-learn experimental sidecar.",
        tech: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Tailwind CSS", "Python FastAPI", "scikit-learn"],
        features: [
            "Native Platform: Course/Topic Prerequisite DAG unlocking and topological learning paths",
            "Native Platform: Assessment-only mastery estimation with recency weighting & skill-gap detection",
            "Native Platform: Course-isolated BM25 retrieval-augmented AI Tutor with citation tracking",
            "Native Platform: Deadline-aware Study Planner and Student/Faculty Recharts analytics",
            "Research Paper: 'Learnova: An Intelligent Personalized Learning and Academic Support Platform'"
        ],
        responsibilities: [
            "Co-authored the IEEE conference paper and contributed to full-stack platform development",
            "Worked on frontend portals, learning analytics views, and backend integration",
            "Maintained strict separation between native platform mastery and experimental ML metrics"
        ],
        roleShort: "Full-stack implementation, learning analytics integration, and IEEE conference paper co-author.",
        architecture: ["React 18 + Recharts SPA", "Express Learning Engine", "MongoDB Atlas + BM25 RAG", "FastAPI ML Sidecar (Experimental)"],
        github: null,
        live: null,
        notice: "Research Note: In the separate OULAD dataset experiment, Histogram-Based Gradient Boosting achieved 0.5295 held-out accuracy and 0.4885 macro F1. These experimental metrics are independent of Learnova's native mastery estimation."
    },
    {
        id: "sofzenix-corporate",
        category: "frontend",
        typeLabel: "Corporate Web Project",
        title: "Sofzenix – Corporate Website",
        summary: "A responsive corporate website presenting company services, digital solutions, client portfolios, and certificate verification through a modern React interface.",
        overview: "Contributed to the corporate web presence for Sofzenix IT Solutions LLP, focused on service presentation, clean component architecture, responsive layouts, and smooth user interactions.",
        problem: "The company needed a modern, responsive digital storefront to showcase its software development, AI automation, digital marketing services, and verifiable internship certificates.",
        solution: "Built reusable React and Tailwind CSS UI components with Framer Motion / GSAP transitions, service detail pages, call-to-action sections, and links to the certificate verification portal.",
        tech: ["React.js", "Tailwind CSS", "JavaScript", "Framer Motion", "React Router"],
        features: [
            "Responsive multi-page layout across mobile, tablet, and desktop viewports",
            "Reusable UI components for services, client showcase, and call-to-action sections",
            "Smooth page and section animations with accessible navigation",
            "Professional footer, social links, and certificate verification integration"
        ],
        responsibilities: [
            "Developed responsive frontend UI components and service presentation pages",
            "Implemented styling, layout structure, and interactive animations in React & Tailwind CSS",
            "Collaborated on UI refinements and cross-device responsiveness"
        ],
        roleShort: "Frontend UI development, responsive layout implementation, and reusable React components.",
        architecture: ["React + Vite SPA", "React Router DOM", "Tailwind CSS Design System", "Certificate Verification Portal"],
        github: null,
        live: "https://sofzenix.in",
        notice: null
    },
    {
        id: "monome",
        category: "frontend",
        typeLabel: "Client Website (2026)",
        title: "Monome Constructions – Client Website",
        summary: "A modern, responsive multi-page client website for Monome Constructions featuring project showcases, service pages, a cost estimator, and an interactive assistant.",
        overview: "Developed the frontend of the Monome Constructions website during my 2026 internship work, focusing on clean visual hierarchy, mobile-friendly navigation, and smooth user experience.",
        problem: "A growing construction business needed a trustworthy, modern web presence to present its residential and commercial projects, services, gallery, and client inquiries.",
        solution: "Built responsive multi-page interfaces using HTML, CSS, Tailwind CSS, and JavaScript, improving website structure, visual presentation, and cross-device usability.",
        tech: ["HTML", "CSS", "Tailwind CSS", "JavaScript"],
        features: [
            "Responsive multi-page architecture (Home, About, Services, Projects, Gallery, Contact)",
            "Project showcase and construction estimator interface",
            "Interactive client-side assistant and structured inquiry flows",
            "Optimized visual layout across desktop and mobile devices"
        ],
        responsibilities: [
            "Developed the frontend with a focus on modern, professional visual design",
            "Built responsive, user-friendly interfaces across all device sizes",
            "Implemented UI improvements, website structure, and performance refinements"
        ],
        roleShort: "Frontend development, responsive UI design, and visual presentation improvements.",
        architecture: ["Multi-Page HTML5", "Tailwind CSS", "Modular Vanilla JS", "Client-Side Assistant"],
        github: null,
        live: "https://monome.in",
        notice: null
    },
    {
        id: "citizencare-ai",
        category: "fullstack",
        typeLabel: "Hackathon Winner (MERN + AI)",
        title: "CitizenCare AI – Citizen Grievance Management Portal",
        summary: "An AI-assisted civic engagement and grievance management platform enabling citizens to register, track, and resolve civic complaints with role-based dashboards.",
        overview: "Recognized with a Special Appreciation Award at the AIX Anantapur National-Level Police Hackathon, CitizenCare AI streamlines citizen-government communication through structured grievance routing and real-time status tracking.",
        problem: "Citizens often lack an accessible, transparent channel to submit civic complaints and track resolution progress, while officials need automated prioritization.",
        solution: "Built a full-stack MERN application with JWT authentication, role-based portals for Citizens, Government Officials, and Administrators, NLP-assisted grievance routing, and interactive tracking.",
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"],
        features: [
            "Secure JWT-authenticated dashboards for Citizens, Officials, and Admins",
            "Grievance submission and multi-stage resolution status tracking",
            "NLP-assisted complaint categorization and automated routing",
            "Analytics dashboard for monitoring response times and complaint patterns"
        ],
        responsibilities: [
            "Full-stack MERN development and REST API design",
            "Implemented role-based workflows and interactive status dashboards",
            "Integrated AI-assisted complaint routing and presentation at AIX Anantapur"
        ],
        roleShort: "Full-stack MERN development, role-based dashboards, and API integration.",
        architecture: ["React SPA", "Express.js + JWT API", "MongoDB", "NLP Grievance Routing"],
        github: null,
        live: "https://citizencareai.onrender.com/",
        notice: null
    }
];

/* ---------- Theme Management ---------- */
const htmlEl = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");
const mobileThemeToggleBtn = document.getElementById("mobile-theme-toggle");
const sunIcon = document.getElementById("theme-icon-sun");
const moonIcon = document.getElementById("theme-icon-moon");

function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (sunIcon && moonIcon) {
        sunIcon.hidden = theme === "dark";
        moonIcon.hidden = theme === "light";
    }
}

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);

function toggleTheme() {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
}

if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleTheme);
if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener("click", toggleTheme);

/* ---------- Navbar Scroll & Active Section Highlight ---------- */
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {
    if (window.scrollY > 24) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    let currentId = "";
    sections.forEach((sec) => {
        const top = sec.offsetTop - 130;
        if (window.scrollY >= top) {
            currentId = sec.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
});

/* ---------- Mobile Drawer ---------- */
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileDrawer = document.getElementById("mobile-drawer");
const mobileCloseBtn = document.getElementById("mobile-close-btn");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

function setMobileDrawer(open) {
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("modal-open", open);
}

if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", () => setMobileDrawer(true));
if (mobileCloseBtn) mobileCloseBtn.addEventListener("click", () => setMobileDrawer(false));
if (mobileDrawer) {
    mobileDrawer.addEventListener("click", (e) => {
        if (e.target === mobileDrawer) setMobileDrawer(false);
    });
}
mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => setMobileDrawer(false));
});

/* ---------- Render Projects & Filter ---------- */
const projectsGrid = document.getElementById("projects-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

function createExternalLinksHTML(project) {
    let html = "";
    if (project.github) {
        html += `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm" aria-label="${project.title} GitHub repository">GitHub</a>`;
    }
    if (project.live) {
        html += `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm" aria-label="${project.title} Live Demo">Live Demo</a>`;
    }
    return html;
}

function renderProjects(filter = "all") {
    const filtered = filter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter);

    projectsGrid.innerHTML = filtered.map((project) => `
        <article class="project-card" data-project-id="${project.id}">
            <div>
                <div class="project-card-top">
                    <span class="project-type">${project.typeLabel}</span>
                    <div class="project-icon-links">
                        ${project.github ? `
                            <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-icon-link" title="View GitHub Repository" aria-label="${project.title} GitHub">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                                </svg>
                            </a>` : ""}
                        ${project.live ? `
                            <a href="${project.live}" target="_blank" rel="noopener noreferrer" class="project-icon-link" title="Open Live Site" aria-label="${project.title} Live Site">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                    <polyline points="15 3 21 3 21 9"></polyline>
                                    <line x1="10" y1="14" x2="21" y2="3"></line>
                                </svg>
                            </a>` : ""}
                    </div>
                </div>

                <h3 class="project-title">${project.title}</h3>
                <p class="project-summary">${project.summary}</p>

                <ul class="project-highlights">
                    ${project.features.slice(0, 3).map((f) => `<li>${f}</li>`).join("")}
                </ul>

                <div class="project-role-line">
                    <strong>My Role:</strong> ${project.roleShort}
                </div>
            </div>

            <div>
                <div class="project-tech">
                    ${project.tech.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
                </div>

                <div class="project-actions">
                    <button type="button" class="btn btn-outline btn-sm view-details-btn" data-id="${project.id}">
                        View Details
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>
                    <div class="project-ext-links">
                        ${createExternalLinksHTML(project)}
                    </div>
                </div>
            </div>
        </article>
    `).join("");

    document.querySelectorAll(".view-details-btn").forEach((btn) => {
        btn.addEventListener("click", () => openProjectModal(btn.dataset.id));
    });
}

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderProjects(btn.dataset.filter);
    });
});

renderProjects("all");

/* ---------- Project Details Modal / Hash Routing ---------- */
const projectModal = document.getElementById("project-modal");
const projectModalBody = document.getElementById("project-modal-body");
const modalTopbarCategory = document.getElementById("modal-topbar-category");
const modalBackBtn = document.getElementById("modal-back-btn");

function openProjectModal(projectId, updateHash = true) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    modalTopbarCategory.textContent = project.typeLabel;
    projectModalBody.innerHTML = `
        <div class="modal-header-meta">
            <span class="project-type">${project.typeLabel}</span>
        </div>
        <h3 class="modal-title" id="modal-project-title">${project.title}</h3>
        <p class="modal-subtitle">${project.overview}</p>

        ${project.notice ? `<div class="modal-notice">${project.notice}</div>` : ""}

        <div class="modal-grid">
            <div class="modal-block">
                <h4>Problem Statement</h4>
                <p>${project.problem}</p>
            </div>
            <div class="modal-block">
                <h4>Solution</h4>
                <p>${project.solution}</p>
            </div>

            <div class="modal-block">
                <h4>Major Features</h4>
                <ul class="modal-list">
                    ${project.features.map((f) => `<li>${f}</li>`).join("")}
                </ul>
            </div>

            <div class="modal-block">
                <h4>My Responsibilities</h4>
                <ul class="modal-list">
                    ${project.responsibilities.map((r) => `<li>${r}</li>`).join("")}
                </ul>
            </div>

            <div class="modal-block full">
                <h4>Architecture &amp; Workflow</h4>
                <div class="arch-flow">
                    ${project.architecture.map((node, i) => `
                        <span class="arch-node">${node}</span>
                        ${i < project.architecture.length - 1 ? '<span class="arch-arrow" aria-hidden="true">→</span>' : ""}
                    `).join("")}
                </div>
            </div>

            <div class="modal-block full">
                <h4>Technology Stack</h4>
                <div class="project-tech" style="margin-bottom: 0;">
                    ${project.tech.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
                </div>
            </div>
        </div>

        <div class="modal-footer-links">
            ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">View GitHub Repository</a>` : ""}
            ${project.live ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Open Live Website</a>` : ""}
            <button type="button" class="btn btn-ghost btn-sm" id="modal-close-bottom-btn">Close Details</button>
        </div>
    `;

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    projectModal.scrollTop = 0;

    if (updateHash) {
        history.replaceState(null, "", `#project/${project.id}`);
    }

    const bottomClose = document.getElementById("modal-close-bottom-btn");
    if (bottomClose) bottomClose.addEventListener("click", closeProjectModal);
}

function closeProjectModal() {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (window.location.hash.startsWith("#project/")) {
        history.replaceState(null, "", "#projects");
    }
}

if (modalBackBtn) modalBackBtn.addEventListener("click", closeProjectModal);
if (projectModal) {
    projectModal.addEventListener("click", (e) => {
        if (e.target === projectModal) closeProjectModal();
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (projectModal.classList.contains("open")) closeProjectModal();
        if (mobileDrawer.classList.contains("open")) setMobileDrawer(false);
    }
});

// Support deep-linking directly to #project/<id>
function handleInitialHash() {
    const hash = window.location.hash;
    if (hash.startsWith("#project/")) {
        const id = hash.replace("#project/", "");
        openProjectModal(id, false);
    }
}
window.addEventListener("hashchange", handleInitialHash);
handleInitialHash();

/* ---------- Copy Email Toast ---------- */
const copyEmailBtn = document.getElementById("copy-email-btn");
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText("charandattu08@gmail.com");
            showToast("Copied: charandattu08@gmail.com");
        } catch {
            showToast("Email: charandattu08@gmail.com");
        }
    });
}

/* ---------- Scroll Reveal Observer ---------- */
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
);

revealEls.forEach((el) => revealObserver.observe(el));
