const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Small typewriter effect for the hero role.
const roleElement = document.getElementById("typed-role");
const roles = [
  "Aspiring Software Engineer",
  "Full Stack Development Learner",
  "Problem-Solving Enthusiast",
  "Technology Explorer"
];

let roleIndex = 0;
let characterIndex = roles[0].length;
let deleting = true;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (deleting) {
    characterIndex--;
    roleElement.textContent = currentRole.slice(0, characterIndex);
    if (characterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
    setTimeout(typeRole, 45);
  } else {
    const nextRole = roles[roleIndex];
    characterIndex++;
    roleElement.textContent = nextRole.slice(0, characterIndex);
    if (characterIndex >= nextRole.length) {
      deleting = true;
      setTimeout(typeRole, 1500);
    } else {
      setTimeout(typeRole, 75);
    }
  }
}

setTimeout(typeRole, 1800);
