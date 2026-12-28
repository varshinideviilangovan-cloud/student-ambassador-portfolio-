
// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu after selecting a section
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Automatically update copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Back to top button
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Add your real social profile URLs here
const socialProfiles = {
  linkedin: "https://www.linkedin.com/in/your-username/",
  github: "https://github.com/your-username",
  instagram: "https://www.instagram.com/your-username/"
};

document.getElementById("linkedinLink").href =
  socialProfiles.linkedin;

document.getElementById("githubLink").href =
  socialProfiles.github;

document.getElementById("instagramLink").href =
  socialProfiles.instagram;
