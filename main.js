const correctPassword = "1919";
const form = document.getElementById("passwordForm");
const input = document.getElementById("passwordInput");
const error = document.getElementById("passwordError");
const screen = document.getElementById("passwordScreen");
const diary = document.getElementById("diary");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (input.value === correctPassword) {
    screen.style.opacity = "0";
    setTimeout(() => {
      screen.hidden = true;
      diary.hidden = false;
      window.scrollTo(0, 0);
    }, 350);
  } else {
    error.textContent = "That is not our secret number ♡";
    input.value = "";
    input.focus();
  }
});

const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
musicToggle.addEventListener("click", async () => {
  try {
    if (music.paused) {
      await music.play();
      musicToggle.textContent = "♫ music on";
    } else {
      music.pause();
      musicToggle.textContent = "♫ music";
    }
  } catch {
    musicToggle.textContent = "Add song first ♫";
  }
});

document.getElementById("openNewMemory").addEventListener("click", () => {
  const box = document.getElementById("newMemory");
  box.hidden = !box.hidden;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("seen");
  });
}, {threshold: 0.12});
document.querySelectorAll(".memory-card,.timeline article,.letter-paper,.polaroid").forEach(el => observer.observe(el));
