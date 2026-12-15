let keyboard = document.querySelector(".keyboard");
let keys = document.querySelectorAll(".keyboard button");
let start = document.querySelector(".start");
let type = document.querySelector(".input");
let timecounter = document.querySelector(".timecounter");

let words = [
  "cat",
  "dog",
  "sun",
  "moon",
  "book",
  "code",
  "game",
  "fast",
  "home",
  "door",
  "room",
  "desk",
  "lamp",
  "pen",
  "water",
  "tea",
  "car",
  "road",
  "city",
  "tree",
  "rain",
  "wind",
  "star",
  "time",
];

let word = "";
let score = 0;
let mistakes = 0;
let time = 60;

function showstats() {
  timecounter.textContent =
    "Time: " + time + "s | Score: " + score + " | Mistakes: " + mistakes;
}

function chooseword() {
  let index = Math.floor(Math.random() * words.length);
  word = words[index];
  type.value = "";
  type.placeholder = word;
}

function tick() {
  if (time <= 0) {
    type.disabled = true;
    type.value = "";
    type.placeholder = "Time's up! Score: " + score;
    return;
  }
  time = time - 1;
  showstats();
  setTimeout(tick, 1000);
}

start.onclick = function () {
  time = 60;
  score = 0;
  mistakes = 0;
  type.disabled = false;
  showstats();
  chooseword();
  type.focus();
  setTimeout(tick, 1000);
};

function checktext() {
  if (time <= 0 || word == "") return;

  let text = type.value.toLowerCase();
  if (text.length < word.length) return;

  if (text == word) {
    score = score + 1;
    type.style.borderBottomColor = "#38b864";
  } else {
    mistakes = mistakes + 1;
    type.style.borderBottomColor = "#d93838";
  }

  showstats();
  setTimeout(function () {
    type.style.borderBottomColor = "#eaeaea";
    chooseword();
  }, 200);
}

type.oninput = checktext;

function pressvisual(btn) {
  btn.classList.add("active");
  setTimeout(function () {
    btn.classList.remove("active");
  }, 150);
}

for (let i = 0; i < keys.length; i++) {
  let btn = keys[i];
  btn.onclick = function () {
    if (type.disabled) return;
    pressvisual(btn);
    type.value = type.value + btn.getAttribute("data-key").toLowerCase();
    checktext();
    type.focus();
  };
}

window.onkeydown = function (e) {
  let target = e.key == " " ? " " : e.key.toUpperCase();
  for (let i = 0; i < keys.length; i++) {
    if (keys[i].getAttribute("data-key") == target) {
      pressvisual(keys[i]);
    }
  }
};

let drag = false;
let oldx = 0;
let oldy = 0;
let rotx = 25;
let rotz = 0;

window.onmousedown = function (e) {
  if (e.target.tagName == "BUTTON" || e.target.tagName == "INPUT") return;
  drag = true;
  oldx = e.clientX;
  oldy = e.clientY;
};

window.onmousemove = function (e) {
  if (!drag) return;
  rotz = rotz + (e.clientX - oldx) * 0.5;
  rotx = rotx - (e.clientY - oldy) * 0.5;
  oldx = e.clientX;
  oldy = e.clientY;
  keyboard.style.transform =
    "translateX(-50%) rotateX(" + rotx + "deg) rotateZ(" + rotz + "deg)";
};

window.onmouseup = function () {
  drag = false;
};
