// render.js

// Fetch JSON data and render content
fetch('data/portfolio.json')
  .then(response => response.json())
  .then(data => {
    renderAbout(data.about);
    renderExperience(data.experience);
    renderProjects(data.projects);
    renderSkills(data.skills);
    renderContact(data.contact);
  })
  .catch(error => console.error("Error loading portfolio data:", error));

// Functions to render each section
function renderAbout(about) {
  document.getElementById("name").textContent = about.name;
  document.getElementById("tagline").textContent = about.tagline;
  document.getElementById("summary").textContent = about.summary;
}

function renderExperience(experienceList) {
  const container = document.getElementById("experience-list");
  experienceList.forEach(exp => {
    const item = document.createElement("div");
    item.className = "job";
    item.innerHTML = `
      <h3>${exp.role} @ ${exp.company}</h3>
      <p><strong>${exp.duration}</strong> - ${exp.location}</p>
      <ul>${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul>
    `;
    container.appendChild(item);
  });
}

function renderProjects(projects) {
  const container = document.getElementById("project-list");
  projects.forEach(proj => {
    const item = document.createElement("div");
    item.className = "project";
    item.innerHTML = `
      <h3>${proj.title}</h3>
      <p>${proj.description}</p>
      <p><strong>Tech:</strong> ${proj.technologies.join(', ')}</p>
      ${proj.link ? `<a href="${proj.link}" target="_blank">View Project</a>` : ''}
    `;
    container.appendChild(item);
  });
}

function renderSkills(skills) {
  const container = document.getElementById("skills-list");
  skills.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill;
    container.appendChild(li);
  });
}

function renderContact(contact) {
  document.getElementById("email").textContent = contact.email;
  document.getElementById("email").href = `mailto:${contact.email}`;
  document.getElementById("phone").textContent = contact.phone;
  document.getElementById("location").textContent = contact.location;
}
