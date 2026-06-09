// Wait for page to fully load before touching anything
document.addEventListener('DOMContentLoaded', () => {

  // --- TYPED.JS ---
  new Typed('#typewriter', {
    strings: [
      "Hello.",
      "Habari.",
      "Bonjour.",
      "I'm Prosper.",
      "Builder of things that think.",
      "Turning ideas into working code.",
      "Always learning. Never stopping.",
    ],
    typeSpeed: 60,
    backSpeed: 30,
    loop: true,
    cursorChar: '_',
  });

  // --- AOS (scroll animations) ---
  AOS.init({
    duration: 700,
    once: true,
    offset: 80,
  });

  // --- LUCIDE ICONS ---
  lucide.createIcons();

  // --- TSPARTICLES ---
  tsParticles.load("particle-bg", {
    particles: {
      number: { value: 60 },
      links: { enable: true, color: "#00f5ff", opacity: 0.15 },
      color: { value: "#00f5ff" },
      move: { enable: true, speed: 0.8 },
      opacity: { value: 0.5 },
      size: { value: 2 },
    },
  });

});


// Include functionality to scroll to 'projects' once the cta-button is clicked
function scrollToProjects() {
  const projectsSection = document.getElementById('projects');

  if (projectsSection) {
    projectsSection.scrollIntoView({ behavior: 'smooth' });
  }
}