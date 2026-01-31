const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveLink() {
  let current = "";
  let maxOffset = -Infinity;

  // Check sections
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    const triggerPoint = sectionTop - sectionHeight / 3;
    
    if (pageYOffset >= triggerPoint && triggerPoint > maxOffset) {
      const id = section.getAttribute("id");
      if (id) {
        current = id;
        maxOffset = triggerPoint;
      }
    }
  });

  // Also check divs with IDs (for centered scroll anchors)
  document.querySelectorAll("div[id]").forEach(div => {
    const divTop = div.offsetTop;
    const triggerPoint = divTop - 200;
    
    if (pageYOffset >= triggerPoint && triggerPoint > maxOffset) {
      current = div.getAttribute("id");
      maxOffset = triggerPoint;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveLink);

// Add hover effect to nav links
navLinks.forEach(link => {
  link.addEventListener("mouseenter", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });

  link.addEventListener("mouseleave", () => {
    updateActiveLink();
  });
});

