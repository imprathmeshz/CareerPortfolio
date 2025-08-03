document.addEventListener("DOMContentLoaded", () => {
  fetch("data/portfolio.json")
    .then((response) => response.json())
    .then((data) => renderPortfolio(data))
    .catch((error) => console.error("Error loading portfolio.json:", error));
});

function renderPortfolio(data) {
  if (!data) {
    console.warn("No portfolio data found.");
    return;
  }

  renderBasicInfo(data.basicInfo);
  renderSkills(data.skills);
  renderExperience(data.experience);
  renderEducation(data.education);
  renderProjects(data.projects);
}

function renderBasicInfo(info) {
  if (!info) return;

  const nameElem = document.getElementById("name");
  const titleElem = document.getElementById("title");
  const summaryElem = document.getElementById("summary");
  const contact = document.getElementById("contact");

  if (nameElem) nameElem.textContent = info.name || "N/A";
  if (titleElem) titleElem.textContent = info.title || "";
  if (summaryElem) summaryElem.textContent = info.summary || "";

  if (contact) {
    contact.innerHTML = `
      <p><strong>Email:</strong> ${info.email || "N/A"}</p>
      <p><strong>Phone:</strong> ${info.phone || "N/A"}</p>
      <p><strong>LinkedIn:</strong> <a href="${info.linkedin || "#"}" target="_blank">${info.linkedin || "N/A"}</a></p>
      <p><strong>GitHub:</strong> <a href="${info.github || "#"}" target="_blank">${info.github || "N/A"}</a></p>
    `;
  }
}

function renderSkills(skills) {
  const container = document.getElementById("skills");
  if (!skills || !Array.isArray(skills) || !container) return;

  container.innerHTML = "";
  skills.forEach((skill) => {
    if (skill) {
      const li = document.createElement("li");
      li.textContent = skill;
      container.appendChild(li);
    }
  });
}

function renderExperience(experience) {
  const container = document.getElementById("experience");
  if (!experience || !Array.isArray(experience) || !container) return;

  container.innerHTML = "";
  experience.forEach((job) => {
    if (!job) return;
    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${job.role || "Unknown Role"} at ${job.company || "Unknown Company"}</h3>
      <p><em>${job.duration || ""}</em></p>
      <p>${job.description || ""}</p>
    `;
    container.appendChild(div);
  });
}

function renderEducation(education) {
  const container = document.getElementById("education");
  if (!education || !Array.isArray(education) || !container) return;

  container.innerHTML = "";
  education.forEach((edu) => {
    if (!edu) return;
    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${edu.degree || "Unknown Degree"} - ${edu.institute || "Unknown Institute"}</h3>
      <p><em>${edu.duration || ""}</em></p>
      <p>${edu.details || ""}</p>
    `;
    container.appendChild(div);
  });
}

function renderProjects(projects) {
  const container = document.getElementById("projects");
  if (!projects || !Array.isArray(projects) || !container) return;

  container.innerHTML = "";
  projects.forEach((project) => {
    if (!project) return;
    const div = document.createElement("div");
    div.innerHTML = `
      <h3>${project.name || "Unnamed Project"}</h3>
      <p>${project.description || ""}</p>
      ${project.link ? `<p><a href="${project.link}" target="_blank">View Project</a></p>` : ""}
    `;
    container.appendChild(div);
  });
}
