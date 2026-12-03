// Akshara PK portfolio — simple vanilla JavaScript interactions

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Light / dark theme toggle. The dark theme is the default.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  themeToggle.textContent = document.body.classList.contains("light-theme") ? "☾" : "☼";
});

// Typing effect for the hero role
const typedRole = document.getElementById("typedRole");
const roles = ["BCA student", "curious learner", "future developer"];
let roleIndex = 0;
let characterIndex = 0;
let deleting = false;
function typeRole() {
  const current = roles[roleIndex];
  typedRole.textContent = current.substring(0, characterIndex);
  if (!deleting && characterIndex < current.length) {
    characterIndex++;
    setTimeout(typeRole, 95);
  } else if (deleting && characterIndex > 0) {
    characterIndex--;
    setTimeout(typeRole, 45);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 750);
  }
}

// Reveal sections when they enter the viewport
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Highlight the navigation link for the section currently on screen
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Back-to-top button
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  toTop.classList.toggle("visible", window.scrollY > 500);
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Certificate detail preview modal
const certModal = document.getElementById("certModal");
document.querySelectorAll(".cert-preview").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("modalTitle").textContent = button.dataset.title;
    document.getElementById("modalIssuer").textContent = button.dataset.issuer;
    certModal.classList.add("open");
    certModal.setAttribute("aria-hidden", "false");
  });
});
function closeCertificateModal() {
  certModal.classList.remove("open");
  certModal.setAttribute("aria-hidden", "true");
}
certModal.querySelectorAll("[data-close]").forEach(element => {
  element.addEventListener("click", closeCertificateModal);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCertificateModal();
});

// Contact form: validate locally. No server or message delivery is connected.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    showFormStatus("Please complete all fields before continuing.", "error");
  } else if (!emailPattern.test(email)) {
    showFormStatus("Please enter a valid email address.", "error");
  } else {
    showFormStatus("Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.", "success");
    contactForm.reset();
  }
});
function showFormStatus(message, type) {
  formStatus.textContent = message;
  formStatus.className = "form-status " + type;
}

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();


// Edit profile details and skill lists. Saved locally in this browser.
const editModal = document.getElementById("editModal");
const editForm = document.getElementById("editForm");
const editStatus = document.getElementById("editStatus");
const defaultProfile = {
  name: "AKSHARA PK", course: "WORK INTEGRATED BCA APPLIED AI AND DATA ANALYTICS", college: "JAIN UNIVERSITY KOCHI", graduation: "2029",
  location: "KOCHI", phone: "+91 77363 43386",
  github: "https://github.com/akshrakrithoshpk", linkedin: "https://www.linkedin.com/in/akshrakrithoshpk", instagram: "https://instagram.com/akshrakrithosh",
  programming: "Python, SQL, C++", web: "HTML", cs: "", tools: ""
};
const profileFields = Object.keys(defaultProfile);
function getProfile() {
  try { return { ...defaultProfile, ...JSON.parse(localStorage.getItem("aksharaPortfolioProfile2029") || "{}") }; }
  catch (error) { return { ...defaultProfile }; }
}
function setSkillTags(elementId, commaList) {
  const container = document.getElementById(elementId);
  container.replaceChildren();
  const skills = commaList.split(",").map(item => item.trim()).filter(Boolean);
  container.closest(".skill-card").hidden = skills.length === 0;
  skills.forEach(skill => {
    const tag = document.createElement("span");
    tag.textContent = skill;
    container.appendChild(tag);
  });
}
function renderProfile(profile) {
  const displayName = profile.name.trim() || defaultProfile.name;
  const parts = displayName.split(/\s+/);
  const first = parts.shift();
  const surname = parts.join(" ");
  document.getElementById("nameDisplay").innerHTML = "";
  document.getElementById("nameDisplay").append(document.createTextNode(first + " "));
  const nameAccent = document.createElement("span");
  nameAccent.textContent = surname ? surname + "." : "";
  document.getElementById("nameDisplay").appendChild(nameAccent);
  document.querySelectorAll(".brand > span:last-child").forEach(el => el.textContent = displayName.toUpperCase());
  document.getElementById("typedRole").textContent = profile.course;
  document.getElementById("locationDisplay").textContent = "⌖ " + profile.location;
  document.getElementById("collegeDisplay").textContent = "✦ " + profile.college;
  document.getElementById("graduationDisplay").textContent = profile.graduation;
  document.getElementById("educationDisplay").textContent = profile.college + " · " + profile.course;
  document.getElementById("educationLocation").textContent = profile.location;
  const phone = document.getElementById("phoneDisplay");
  phone.textContent = profile.phone;
  phone.href = "tel:" + profile.phone.replace(/[^+\d]/g, "");
  const links = [
    ["githubContact", profile.github, "GitHub"], ["linkedinContact", profile.linkedin, "LinkedIn"], ["instagramContact", profile.instagram, "Instagram"]
  ];
  links.forEach(([id, url, label]) => { const link = document.getElementById(id); link.href = url; link.textContent = url.replace(/^https?:\/\//, "").replace(/\/$/, "") + " ↗"; });
  // Also update the social links shown below the hero buttons.
  const heroSocials = document.querySelectorAll(".social-links a");
  [profile.github, profile.linkedin, profile.instagram].forEach((url, index) => { heroSocials[index].href = url; });
  setSkillTags("programmingSkills", profile.programming);
  setSkillTags("webSkills", profile.web);
  setSkillTags("csSkills", profile.cs);
  setSkillTags("toolSkills", profile.tools);
  document.title = displayName + " | Applied AI & Data Analytics Portfolio";
}
function fillEditor(profile) {
  profileFields.forEach(key => { document.getElementById("edit" + key[0].toUpperCase() + key.slice(1)).value = profile[key]; });
}
document.getElementById("openEditor").addEventListener("click", () => {
  fillEditor(getProfile());
  editModal.classList.add("open");
  editModal.setAttribute("aria-hidden", "false");
});
function closeEditor() { editModal.classList.remove("open"); editModal.setAttribute("aria-hidden", "true"); }
editModal.querySelectorAll("[data-editor-close]").forEach(button => button.addEventListener("click", closeEditor));
editForm.addEventListener("submit", event => {
  event.preventDefault();
  const updated = {};
  profileFields.forEach(key => { updated[key] = document.getElementById("edit" + key[0].toUpperCase() + key.slice(1)).value.trim(); });
  if (!updated.name || !updated.college || !updated.course) {
    editStatus.textContent = "Please enter your name, course and college.";
    editStatus.className = "form-status error";
    return;
  }
  try { localStorage.setItem("aksharaPortfolioProfile2029", JSON.stringify(updated)); }
  catch (error) { /* The page still updates for this session if storage is unavailable. */ }
  renderProfile(updated);
  editStatus.textContent = "Your portfolio details have been updated and saved in this browser.";
  editStatus.className = "form-status success";
});
document.getElementById("resetEditor").addEventListener("click", () => {
  fillEditor(defaultProfile);
  try { localStorage.removeItem("aksharaPortfolioProfile2029"); } catch (error) {}
  renderProfile(defaultProfile);
  editStatus.textContent = "Default details restored.";
  editStatus.className = "form-status success";
});
renderProfile(getProfile());
