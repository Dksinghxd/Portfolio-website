// Load profile image
const profileImg = document.getElementById('profileImg');
if (profileImg) {
  profileImg.src = '/Image/dsingh9.jpg';
  profileImg.style.opacity = '1';
}

const portfolioData = {
  brandName: "DK Portfolio",
  hero: {
    avatarText: "DK",
    tagline: "Build. Solve. Improve.",
    name: "Deepak Kumar",
    role: "Full Stack Developer",
    description:
      "Passionate full-stack developer crafting scalable solutions with React, Node.js, and MongoDB. I specialize in building secure, high-performance applications with clean architecture and seamless user experiences.",
    tech: ["React.js", "Node.js", "MongoDB", "JavaScript", "Express.js", "Docker", "JWT"]
  },
  about: {
    journey: [
      "Hi! I'm Deepak Kumar, a full-stack developer passionate about building scalable, secure applications that solve real-world problems.",
      "Currently pursuing B.Tech in Computer Science at Lovely Professional University, I specialize in MERN stack development with expertise in RESTful APIs, authentication systems, and payment integrations.",
      "I focus on clean code architecture, performance optimization, and modern deployment practices using Docker and CI/CD pipelines. I'm driven by the intersection of functionality and user experience."
    ],
    approach:
      "I believe in creating software that's not just functional but also maintainable and user-centric. Every project I build emphasizes secure authentication, modular architecture, and seamless performance. I'm constantly learning emerging technologies and best practices.",
    quickFacts: [
      { label: "Location", value: "Phagwara, Punjab" },
      { label: "Education", value: "B.Tech CSE (LPU)" },
      { label: "Current Focus", value: "Full Stack Development" }
    ],
    hobbies: ["Problem Solving", "Open Source", "Tech Blogs"]
  },
  resume: {
    resumeUrl: "./resume/DeepakSinghGeneralCv.pdf",
    experience: [
      {
        title: "ExpenseMerge",
        org: "Full Stack Project",
        date: "Feb 2025",
        summary: "Built a scalable full-stack finance app with RBAC, JWT/OAuth2 authentication, RESTful APIs, and Razorpay subscriptions with webhook integration."
      },
      {
        title: "Zaika Vault",
        org: "Full Stack Project",
        date: "Nov 2025",
        summary: "Developed a MERN-stack recipe platform with secure authentication, high-performance APIs, Docker containerization, and CI/CD pipelines using GitHub Actions."
      },
      {
        title: "Real-Time Parking Slot Allocation System",
        org: "DSA Training Project",
        date: "Oct 2026",
        summary: "Designed a C++ console application using data structures and algorithms for efficient vehicle parking management and slot optimization."
      }
    ],
    education: [
      {
        title: "Lovely Professional University",
        org: "Bachelor of Technology - Computer Science and Engineering",
        date: "Aug 2023 - Present"
      },
      {
        title: "Guru Gobind Singh Public School",
        org: "Intermediate",
        date: "Apr 2021 - Mar 2022"
      },
      {
        title: "Manas Bharti Educational Complex",
        org: "Matriculation",
        date: "Apr 2019 - Mar 2020"
      }
    ]
  },
  skills: [
    { name: "C", level: 80 },
    { name: "C++", level: 75 },
    { name: "Java", level: 75 },
    { name: "Python", level: 70 },
    { name: "JavaScript", level: 90 },
    { name: "React.js", level: 88 },
    { name: "Node.js", level: 87 },
    { name: "Express.js", level: 86 },
    { name: "MongoDB", level: 85 },
    { name: "MySQL", level: 80 },
    { name: "Tailwind CSS", level: 88 },
    { name: "Git & GitHub", level: 90 }
  ],
  projectFilters: ["All", "Full Stack", "Frontend", "Backend", "MERN", "DSA"],
  projects: [
    {
      title: "ExpenseMerge",
      category: "Full Stack",
      description: "Scalable full-stack finance app combining group expense splitting and personal finance management with secure payments.",
      tech: ["React.js", "Node.js", "MongoDB", "Razorpay"],
      liveUrl: "#",
      sourceUrl: "https://github.com/Dksinghxd",
      image: "/projects/expensemerge-placeholder.svg"
    },
    {
      title: "Zaika Vault",
      category: "MERN",
      description: "MERN-stack recipe platform with secure authentication, recipe sharing, rating, bookmarking, and subscription-based payments.",
      tech: ["React.js", "Express.js", "MongoDB", "Docker", "JWT"],
      liveUrl: "https://zaika-vault.vercel.app/",
      sourceUrl: "https://github.com/Dksinghxd",
      image: "/projects/zaika-vault-placeholder.svg"
    },
    {
      title: "Parking Management System",
      category: "DSA",
      description: "Console-based application automating vehicle parking management using data structures and algorithms.",
      tech: ["C++", "Data Structures", "Algorithms"],
      liveUrl: "#",
      sourceUrl: "#",
      image: "/projects/parking-placeholder.svg"
    }
  ],
  certifications: [
    {
      title: "Cloud Computing",
      issuer: "NPTEL",
      date: "October 2025",
      note: "Cloud architecture, virtualization, and deployment models",
      certUrl: "https://drive.google.com/file/d/1Jdttg9N4uOPA-O5rqSFdQ5uC_UOc34lM/view?usp=sharing"
    },
    {
      title: "Responsive Web Design",
      issuer: "Free Code Camp",
      date: "November 2023",
      note: "HTML, CSS, and responsive design principles",
      certUrl: "https://www.freecodecamp.org/certification/deepak17kumar/responsive-web-design"
    },
    {
      title: "Fundamentals of Data Structures",
      issuer: "Lovely Professional University",
      date: "October 2026",
      note: "Core DSA concepts and algorithm implementation",
      certUrl: "https://drive.google.com/file/d/1_1ISVq5uQP1jfxVTlEfhxHH2TkBy_YXc/view"
    }
  ],
  achievements: [
    {
      title: "50+ DSA Problems on LeetCode",
      detail: "Tackled 50+ Data Structure and Algorithm problems, demonstrating problem-solving dedication and technical proficiency.",
      date: "March 2026"
    },
    {
      title: "4-Star C Rating on HackerRank",
      detail: "Earned 4-star C rating on HackerRank, showcasing strong programming fundamentals and algorithmic skills.",
      date: "February 2026"
    },
    {
      title: "Full Stack Project Deployment",
      detail: "Successfully deployed production-ready MERN applications with Docker, CI/CD pipelines, and secure authentication.",
      date: "November 2025"
    }
  ],
  contact: {
    line: "Open to internships, freelance opportunities, and collaborations on impactful projects. Let's connect!",
    links: [
      { label: "Email", href: "mailto:deepaksingh17072005@gmail.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/deepak-kumar-singh123/" },
      { label: "GitHub", href: "https://github.com/Dksinghxd" },
      { label: "Phone", href: "tel:+917061991471" }
    ]
  }
};

const byId = (id) => document.getElementById(id);

function renderHero() {
  byId("brandName").textContent = portfolioData.brandName;
  byId("heroAvatar").textContent = portfolioData.hero.avatarText;
  byId("heroTagline").textContent = portfolioData.hero.tagline;
  byId("heroName").textContent = portfolioData.hero.name;
  byId("heroRole").textContent = portfolioData.hero.role;
  byId("heroDescription").textContent = portfolioData.hero.description;

  byId("heroTechChips").innerHTML = portfolioData.hero.tech
    .map((item) => `<span class="chip">${item}</span>`)
    .join("");
}

function renderAbout() {
  byId("quickFacts").innerHTML = portfolioData.about.quickFacts
    .map(
      (fact) => `<li><small>${fact.label}</small><div><strong>${fact.value}</strong></div></li>`
    )
    .join("");

  byId("hobbies").innerHTML = portfolioData.about.hobbies
    .map((hobby) => `<li>${hobby}</li>`)
    .join("");

  byId("journeyText").innerHTML = portfolioData.about.journey
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");

  byId("approachText").textContent = portfolioData.about.approach;
}

function timelineMarkup(items) {
  return items
    .map(
      (item) => `
      <article class="timeline-item">
        <div class="timeline-top">
          <span class="timeline-title">${item.title}</span>
          <small>${item.date}</small>
        </div>
        <div class="timeline-meta">${item.org}</div>
        <p>${item.summary}</p>
      </article>
    `
    )
    .join("");
}

function renderResume() {
  byId("experienceTimeline").innerHTML = timelineMarkup(portfolioData.resume.experience);
  byId("educationTimeline").innerHTML = timelineMarkup(portfolioData.resume.education);
  byId("resumeDownload").href = portfolioData.resume.resumeUrl;
}

function renderSkills() {
  byId("skillsGrid").innerHTML = portfolioData.skills
    .map(
      (skill) => `
      <article class="skill-card">
        <div class="skill-head">
          <strong>${skill.name}</strong>
          <span>${skill.level}%</span>
        </div>
        <div class="progress"><span style="width:${skill.level}%"></span></div>
      </article>
    `
    )
    .join("");
}

function projectCard(project) {
  return `
    <article class="project-card" data-category="${project.category}">
      <div class="project-thumb" ${project.image ? `style="background-image: url('${project.image}'); background-size: cover; background-position: center;"` : ""}></div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="card-tags">${project.tech.map((tag) => `<span class="chip">${tag}</span>`).join("")}</div>
      <div class="card-actions">
        <a href="${project.liveUrl}" target="_blank" rel="noreferrer">Live Demo</a>
        <a href="${project.sourceUrl}" target="_blank" rel="noreferrer">Source Code</a>
      </div>
    </article>
  `;
}

function renderProjects() {
  const filterContainer = byId("projectFilters");
  const grid = byId("projectsGrid");

  filterContainer.innerHTML = portfolioData.projectFilters
    .map(
      (filter, index) =>
        `<button class="filter-btn ${index === 0 ? "active" : ""}" data-filter="${filter}">${filter}</button>`
    )
    .join("");

  grid.innerHTML = portfolioData.projects.map(projectCard).join("");

  filterContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) {
      return;
    }

    const selected = button.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    document.querySelectorAll(".project-card").forEach((card) => {
      const category = card.dataset.category;
      card.style.display = selected === "All" || selected === category ? "block" : "none";
    });
  });
}

function renderCertifications() {
  byId("certGrid").innerHTML = portfolioData.certifications
    .map(
      (cert) => `
      <article class="cert-card">
        <h3>${cert.title}</h3>
        <p>${cert.note}</p>
        <small>${cert.issuer}</small>
        <div class="cert-date">${cert.date}</div>
        ${cert.certUrl && cert.certUrl !== '#' ? `<a href="${cert.certUrl}" target="_blank" rel="noreferrer" class="cert-link">View Certificate</a>` : ''}
      </article>
    `
    )
    .join("");
}

function renderAchievements() {
  byId("achievementList").innerHTML = portfolioData.achievements
    .map(
      (item) => `
      <article class="achievement-item">
        <strong>${item.title}</strong>
        <p>${item.detail}</p>
        <small>${item.date}</small>
      </article>
    `
    )
    .join("");
}

function renderContact() {
  byId("contactLine").textContent = portfolioData.contact.line;
  byId("contactLinks").innerHTML = portfolioData.contact.links
    .map((link) => `<a href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>`)
    .join("");
}

function setupNav() {
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href")));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", isMatch);
        });
      });
    },
    { rootMargin: "-45% 0px -45% 0px" }
  );

  sections.forEach((section) => section && observer.observe(section));

  const menuToggle = byId("menuToggle");
  const mainNav = byId("mainNav");

  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
    });
  });
}

function renderFooter() {
  const year = new Date().getFullYear();
  byId("footerText").textContent = `© ${year} ${portfolioData.hero.name}. Crafted with passion.`;
}

function init() {
  renderHero();
  renderAbout();
  renderResume();
  renderSkills();
  renderProjects();
  renderCertifications();
  renderAchievements();
  renderContact();
  renderFooter();
  setupNav();
}

init();
