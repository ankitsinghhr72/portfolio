/* EDIT YOUR PORTFOLIO DETAILS HERE */

const portfolio = {
  email: "your-email@example.com",

  github: "https://github.com/yourusername",

  linkedin: "https://www.linkedin.com/in/yourusername/",

  skills: [
    { name: "HTML & CSS", detail: "Web Structure and Design" },
    { name: "JavaScript", detail: "Interactive Web Development" },
    { name: "Python", detail: "Programming and Logic" },
    { name: "Java", detail: "Object Oriented Programming" },
    { name: "Git & GitHub", detail: "Version Control" },
    { name: "Responsive Design", detail: "Mobile Friendly Websites" }
  ],

  projects: [
    {
      name: "RajBhoj",
      type: "Web Development",
      description: "A food-focused project built to create a useful digital experience.",
      github: "#",https://6a1469552d47007782734066--eclectic-puffpuff-662c56.netlify.app/
      demo: "#"https://6a1469552d47007782734066--eclectic-puffpuff-662c56.netlify.app/
    },
    {
      name: "Gramveda",
      type: "Web Development",
      description: " A digital platform designed to connect rural communities with technology and provide useful digital solutions",
      github: "#",https://strong-lollipop-47567e.netlify.app/
      demo: "#"https://strong-lollipop-47567e.netlify.app/
    }
  ]
};

/* DISPLAY SKILLS */

const skillsGrid = document.getElementById("skillsGrid");

portfolio.skills.forEach(skill => {
  const card = document.createElement("div");
  card.className = "skill-card";

  const title = document.createElement("h3");
  title.textContent = skill.name;

  const detail = document.createElement("p");
  detail.textContent = skill.detail;

  card.append(title, detail);
  skillsGrid.appendChild(card);
});

/* DISPLAY PROJECTS */

const projectsGrid = document.getElementById("projectsGrid");

portfolio.projects.forEach(project => {
  const card = document.createElement("article");
  card.className = "project-card";

  const type = document.createElement("span");
  type.className = "project-type";
  type.textContent = project.type;

  const title = document.createElement("h3");
  title.textContent = project.name;

  const description = document.createElement("p");
  description.textContent = project.description;

  const links = document.createElement("div");
  links.className = "project-links";

  if (project.github !== "#") {
    const github = document.createElement("a");
    github.href = project.github;
    github.target = "_blank";
    github.rel = "noopener noreferrer";
    github.textContent = "GitHub ↗";
    links.appendChild(github);
  }

  if (project.demo !== "#") {
    const demo = document.createElement("a");
    demo.href = project.demo;
    demo.target = "_blank";
    demo.rel = "noopener noreferrer";
    demo.textContent = "Live Demo ↗";
    links.appendChild(demo);
  }

  card.append(type, title, description, links);
  projectsGrid.appendChild(card);
});

/* CONTACT LINKS */

document.getElementById("emailButton").href =
  "mailto:" + portfolio.email;

document.getElementById("githubLink").href = portfolio.github;

document.getElementById("linkedinLink").href = portfolio.linkedin;

/* CURRENT YEAR */

document.getElementById("year").textContent =
  new Date().getFullYear();
