const profileData = {
  greeting: "Hi I am",
  name: "Ahmed Elnwawy",
  role: "ML Engineer",
  services:
    "Machine learning model development, data analysis and visualization, NLP pipelines, and AI automation workflows.",
  about:
    "I am an aspiring Machine Learning Engineer and currently an undergraduate at Minia National University, specializing in Artificial Intelligence. I have hands-on experience in data preprocessing, model training, and evaluation using Python, Scikit-learn, and visualization tools.",
  projects: [
    {
      title: "Cars Price Prediction",
      description:
        "Designed an automated pricing model that analyzes vehicle attributes to predict current market value using historical data."
    },
    {
      title: "Customer Retention Analysis",
      description:
        "Built a predictive classification system for telecom churn and identified key factors to support proactive customer retention."
    },
    {
      title: "Machine Learning Internship Work",
      description:
        "Built and evaluated classification and regression models using Logistic Regression, Naive Bayes, and Decision Trees with proper preprocessing and feature engineering."
    }
  ],
  stats: {
    experience: "2+",
    projectsDone: "10+",
    clients: "5+"
  },
  contact: {
    phone: "+201002067506",
    email: "ahmedabdallla01@gmail.com",
    linkedin: "https://www.linkedin.com/in/ahmd-abdalla",
    github: "https://github.com/ahmedadalla",
    cv: "myinfo/mycv.pdf"
  }
};

const byId = (id) => document.getElementById(id);

function applyProfileData(data) {
  byId("greeting-text").textContent = data.greeting;
  byId("name-text").textContent = data.name;
  byId("role-text").textContent = data.role;
  byId("services-text").textContent = data.services;
  byId("about-text").textContent = data.about;
  byId("footer-name").textContent = data.name;
  byId("exp-stat").textContent = data.stats.experience;
  byId("project-stat").textContent = data.stats.projectsDone;
  byId("client-stat").textContent = data.stats.clients;

  const projectsRoot = byId("projects-grid");
  projectsRoot.innerHTML = "";
  data.projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    card.appendChild(title);
    card.appendChild(description);
    projectsRoot.appendChild(card);
  });

  const emailLink = byId("email-link");
  const phoneLink = byId("phone-link");
  const contactLinkedinLink = byId("contact-linkedin-link");
  const contactGithubLink = byId("contact-github-link");
  byId("phone-text").textContent = data.contact.phone;
  phoneLink.href = `tel:${data.contact.phone}`;

  byId("email-text").textContent = data.contact.email;
  emailLink.href = `mailto:${data.contact.email}`;

  contactLinkedinLink.href = data.contact.linkedin;
  contactGithubLink.href = data.contact.github;
  byId("cv-link").href = data.contact.cv;
}

function handlePhotoFallback() {
  const photo = byId("profile-photo");

  photo.addEventListener("error", () => {
    photo.src =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%23ff6f3c'/%3E%3Cstop offset='1' stop-color='%23009f8b'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='1000' fill='url(%23g)'/%3E%3Ccircle cx='400' cy='340' r='130' fill='%23ffffff55'/%3E%3Crect x='220' y='500' rx='120' ry='120' width='360' height='320' fill='%23ffffff55'/%3E%3C/svg%3E";
  });
}

function revealOnScroll() {
  const elements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  elements.forEach((el) => observer.observe(el));
}

function setupMobileMenu() {
  const toggle = byId("menu-toggle");
  const nav = byId("site-nav");
  if (!toggle || !nav) {
    return;
  }

  toggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

applyProfileData(profileData);
handlePhotoFallback();
revealOnScroll();
setupMobileMenu();
