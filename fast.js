let keyboard = document.querySelector(".keyboard");
let keys = document.querySelectorAll(".keyboard button");
let start = document.querySelector(".start");
let type = document.querySelector(".input");
let timecounter = document.querySelector(".timecounter");
let words = [
  "keyboard",
  "coding",
  "speed",
  "developer",
  "design",
  "screen",
  "project",
  "random",
  "practice",
  "future",
  "system",
  "window",
  "button",
  "now",
  "cardboard",
  "create",
  "shadow",
  "yellow",
  "modern",
  "rocket",
  "master",
  "fast",
  "galaxy",
  "browser",
  "network",
  "digital",
  "element",
  "console",
  "function",
  "variable",
  "object",
  "string",
  "number",
  "matrix",
  "pixel",
  "vector",
  "render",
  "motion",
  "smooth",
  "energy",
  "planet",
  "orbit",
  "gravity",
  "horizon",
  "thunder",
  "forest",
  "desert",
  "ocean",
  "island",
  "bridge",
  "castle",
  "tower",
  "mirror",
  "crystal",
  "diamond",
  "silver",
  "golden",
  "magnet",
  "engine",
  "circuit",
  "battery",
  "signal",
  "sensor",
  "camera",
  "laptop",
  "tablet",
  "server",
  "cloud",
  "memory",
  "script",
  "syntax",
  "logic",
  "binary",
  "puzzle",
  "target",
  "winner",
  "trophy",
  "sprint",
  "turbo",
  "flash",
  "legend",
];
let currentword = "";
let mistakes = 0;
let score = 0;
let time = 60;
let timer = null;
function updatestats() {
  timecounter.textContent =
    "Time: " + time + "s | Score: " + score + " | Mistakes: " + mistakes;
}
function nextword() {
  let r = Math.floor(Math.random() * words.length);
  currentword = words[r];
  type.value = "";
  type.placeholder = currentword;
}
function starttimer() {
  clearInterval(timer);
  time = 60;
  score = 0;
  mistakes = 0;
  type.disabled = false;
  type.style.borderBottomColor = "#eaeaea";
  type.style.color = "#f3c623";
  updatestats();
  timer = setInterval(function () {
    time--;
    updatestats();
    if (time <= 0) {
      clearInterval(timer);
      type.disabled = true;
      type.value = "";
      type.placeholder =
        "Time's up! Score: " + score + " | Mistakes: " + mistakes;
      currentword = "";
    }
  }, 1000);
}
start.addEventListener("click", function () {
  starttimer();
  nextword();
  type.focus();
});
for (let i = 0; i < keys.length; i++) {
  keys[i].addEventListener("click", function () {
    if (type.disabled) return;
    let btn = this;
    btn.classList.add("active");
    setTimeout(function () {
      btn.classList.remove("active");
    }, 150);
    let ch = btn.getAttribute("data-key");
    type.value += ch.toLowerCase();
    type.dispatchEvent(new Event("input"));
    type.focus();
  });
}
type.addEventListener("keydown", function (e) {
  if (
    e.key === "Backspace" ||
    e.key === "Delete" ||
    e.key === "ArrowLeft" ||
    e.key === "ArrowRight" ||
    e.key === "Home"
  ) {
    e.preventDefault();
  }
});
type.addEventListener("input", function () {
  if (currentword === "") return;
  let val = type.value.toLowerCase();
  if (currentword.indexOf(val) !== 0) {
    mistakes++;
    updatestats();
    type.style.borderBottomColor = "#d93838";
    type.style.color = "#d93838";
    type.disabled = true;
    setTimeout(function () {
      if (time > 0) {
        type.disabled = false;
        type.style.borderBottomColor = "#eaeaea";
        type.style.color = "#f3c623";
        nextword();
        type.focus();
      }
    }, 300);
    return;
  }
  if (val === currentword) {
    score++;
    updatestats();
    type.style.borderBottomColor = "#38b864";
    setTimeout(function () {
      type.style.borderBottomColor = "#eaeaea";
      nextword();
    }, 150);
  }
});
window.addEventListener("keydown", function (e) {
  let k = e.key === " " ? " " : e.key.toUpperCase();
  let b = document.querySelector('.keyboard button[data-key="' + k + '"]');
  if (b) {
    b.classList.add("active");
    setTimeout(function () {
      b.classList.remove("active");
    }, 150);
  }
});
let moving = false;
let sx = 0;
let sy = 0;
let rx = 40;
let rz = 0;
window.addEventListener("mousedown", function (e) {
  if (
    e.target.tagName === "BUTTON" ||
    e.target.tagName === "INPUT" ||
    e.target.tagName === "SPAN"
  )
    return;
  moving = true;
  sx = e.clientX;
  sy = e.clientY;
});
window.addEventListener("mousemove", function (e) {
  if (!moving) return;
  rz += (e.clientX - sx) * 0.5;
  rx -= (e.clientY - sy) * 0.5;
  sx = e.clientX;
  sy = e.clientY;
  keyboard.style.transform =
    "translateX(-50%) rotateX(" + rx + "deg) rotateZ(" + rz + "deg)";
});
window.addEventListener("mouseup", function () {
  moving = false;
});
