
// A Little More Us ♡

const $ = selector => document.querySelector(selector);

const screens = [...document.querySelectorAll(".screen")];

function showScreen(id) {
  screens.forEach(screen => screen.classList.remove("active"));

  document.getElementById(id).classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (id === "reveal") {
    startFireworks();
  } else {
    stopFireworks();
  }
}


// FLOATING STARS

const starField = $(".stars");

for (let i = 0; i < 85; i++) {
  const star = document.createElement("span");

  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";

  star.style.setProperty(
    "--duration",
    2 + Math.random() * 4 + "s"
  );

  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.opacity = .15 + Math.random() * .45;

  const size = 1 + Math.random() * 2;

  star.style.width = size + "px";
  star.style.height = size + "px";

  starField.appendChild(star);
}


// TERMINAL TYPING EFFECT

const lines = [
  " > initializing newyear.exe...",
  " > recipient: Seanne Therese",
  " > occasion: New Year 2027",
  " > loading little memories...",
  " > adding lots of love...",
  ""
];

const output = $("#terminal-output");
const openBtn = $("#open-surprise");
const cursor = $(".cursor");

let questionBox = null;
let choiceBox = null;
let noCount = 0;

function createReadyPrompt() {
  questionBox = document.createElement("div");
  questionBox.className = "ready-question";
  questionBox.textContent = "Are you ready? ♡";

  choiceBox = document.createElement("div");
  choiceBox.className = "ready-choices";

  output.appendChild(questionBox);
  output.appendChild(choiceBox);

  showChoices();
}

function showChoices() {
  choiceBox.innerHTML = "";

  const yesButton = document.createElement("button");
  yesButton.className = "terminal-choice yes-choice";
  yesButton.textContent = "YES!! ♡";

  const noButton = document.createElement("button");
  noButton.className = "terminal-choice no-choice";
  noButton.textContent = "NO";

  yesButton.addEventListener("click", acceptSurprise);
  noButton.addEventListener("click", declineSurprise);

  choiceBox.appendChild(yesButton);
  choiceBox.appendChild(noButton);

  choiceBox.classList.remove("choice-enter");
  void choiceBox.offsetWidth;
  choiceBox.classList.add("choice-enter");
}

function acceptSurprise() {
  questionBox.textContent = "YAY!! I knew you'd say yes. ♡";

  choiceBox.classList.add("hidden");

  setTimeout(() => {
    openBtn.classList.remove("hidden");
  }, 450);
}



function declineSurprise() {
  noCount++;

  if (noCount === 1) {
    questionBox.textContent = "r u sure? :(";
  } else if (noCount === 2) {
    questionBox.textContent = "baby naman :((";
  } else if (noCount === 3) {
    questionBox.textContent = "third time's a charm, right? ♡";
  } else {
    questionBox.textContent = "c'mon love, ayaw mo talaga :(";

    choiceBox.innerHTML = `
      <button class="terminal-choice yes-choice" onclick="acceptSurprise()">
        YES ♡
      </button>
      <button class="terminal-choice yes-choice" onclick="acceptSurprise()">
        OKAY 🙄
      </button>
    `;

    return;
  }

  questionBox.classList.remove("question-enter");
  void questionBox.offsetWidth;
  questionBox.classList.add("question-enter");

  showChoices();
}



function typeLines(index = 0) {
  if (index >= lines.length) {
    cursor.style.display = "none";
    createReadyPrompt();
    return;
  }

  const line = document.createElement("div");

  output.appendChild(line);

  let charIndex = 0;

  function type() {
    if (charIndex < lines[index].length) {
      line.textContent += lines[index][charIndex];

      charIndex++;

      setTimeout(type, 27 + Math.random() * 24);
    } else {
      setTimeout(() => typeLines(index + 1), 220);
    }
  }

  type();
}

window.addEventListener("load", () => {
  setTimeout(() => typeLines(), 500);
});


// BUTTON INTERACTIONS

openBtn.addEventListener("click", () => showScreen("reveal"));

$("#read-letter").addEventListener("click", () => {
  showScreen("letter");
});

$("#to-ending").addEventListener("click", () => {
  showScreen("ending");
});

$("#replay").addEventListener("click", () => {
  output.innerHTML = "";

  openBtn.classList.add("hidden");
  cursor.style.display = "";

  questionBox = null;
  choiceBox = null;
  noCount = 0;

  showScreen("intro");

  setTimeout(() => typeLines(), 250);
});


// CANVAS FIREWORKS

const canvas = $("#fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let frame = null;
let running = false;

function resize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resize();

window.addEventListener("resize", resize);

const colors = [
  "#a9c9e9",
  "#e85b65",
  "#e5c99a",
  "#f2ebdf"
];

function burst(x, y) {
  const count = 36 + Math.random() * 22 | 0;

  const color = colors[
    Math.random() * colors.length | 0
  ];

  for (let i = 0; i < count; i++) {
    const angle = 2 * Math.PI * i / count;
    const speed = .7 + Math.random() * 2.7;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 55 + Math.random() * 25,
      max: 80,
      size: 1 + Math.random() * 1.7,
      color
    });
  }
}

function animate() {
  if (!running) return;

  ctx.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );

  if (Math.random() < .045) {
    burst(
      window.innerWidth * (.15 + Math.random() * .7),
      window.innerHeight * (.15 + Math.random() * .45)
    );
  }

  particles = particles.filter(p => p.life > 0);

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;

    p.vy += .012;
    p.vx *= .992;
    p.vy *= .992;

    p.life--;

    ctx.globalAlpha = Math.max(0, p.life / p.max);
    ctx.fillStyle = p.color;

    ctx.shadowBlur = 9;
    ctx.shadowColor = p.color;

    ctx.beginPath();

    ctx.arc(
      p.x,
      p.y,
      p.size,
      0,
      Math.PI * 2
    );

    ctx.fill();
  });

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;

  frame = requestAnimationFrame(animate);
}

function startFireworks() {
  if (running) return;

  running = true;

  burst(
    window.innerWidth * .25,
    window.innerHeight * .28
  );

  burst(
    window.innerWidth * .75,
    window.innerHeight * .23
  );

  animate();
}

function stopFireworks() {
  running = false;

  if (frame) {
    cancelAnimationFrame(frame);
  }

  ctx.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );
}
