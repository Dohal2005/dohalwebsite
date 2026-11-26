// Our Little Universe — gentle interactions, no external JavaScript libraries.
document.addEventListener("DOMContentLoaded", () => {
  const starField = document.querySelector(".star-field");
  // A small, static set of stars keeps the page lightweight and works offline.
  for (let i = 0; i < 85; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${(i * 37.17) % 100}%`;
    star.style.top = `${(i * 61.73) % 100}%`;
    star.style.animationDelay = `${(i % 9) * -0.47}s`;
    star.style.opacity = `${0.2 + ((i % 6) * 0.1)}`;
    starField.appendChild(star);
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  document.getElementById("openEnvelope").addEventListener("click", () => {
    document.getElementById("welcome").scrollIntoView({ behavior: "smooth" });
  });

  const audio = document.getElementById("backgroundMusic");
  const toggle = document.getElementById("musicToggle");
  const label = document.getElementById("musicLabel");
  toggle.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        toggle.setAttribute("aria-pressed", "true");
        label.textContent = "Pause our music";
      } catch (error) {
        label.textContent = "Add music file first";
      }
    } else {
      audio.pause();
      toggle.setAttribute("aria-pressed", "false");
      label.textContent = "Play our music";
    }
  });
  audio.addEventListener("ended", () => {
    toggle.setAttribute("aria-pressed", "false");
    label.textContent = "Play our music";
  });
});
