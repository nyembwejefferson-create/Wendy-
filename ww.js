const OPEN_LINE = "Ma chère Wendy,";

const progressFill = document.getElementById("progressFill");
const typedLine = document.getElementById("typedLine");
const replyBox = document.getElementById("replyBox");

const toChapter2 = document.getElementById("toChapter2");
const toChapter3 = document.getElementById("toChapter3");
const yesBtn = document.getElementById("yesBtn");
const thinkBtn = document.getElementById("thinkBtn");
const restartBtn = document.getElementById("restartBtn");

let typingTimer = null;

function setChapter(num) {
  document.querySelectorAll(".chapter").forEach((el) => el.classList.remove("active"));
  document.getElementById(`chapter${num}`).classList.add("active");
  progressFill.style.width = `${(num / 3) * 100}%`;
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (num === 2) {
    typeOpening(OPEN_LINE);
  }
}

function typeOpening(text) {
  clearInterval(typingTimer);
  typedLine.textContent = "";
  let i = 0;

  typingTimer = setInterval(() => {
    typedLine.textContent += text.charAt(i);
    i += 1;
    if (i >= text.length) {
      clearInterval(typingTimer);
    }
  }, 75);
}

toChapter2.addEventListener("click", () => setChapter(2));
toChapter3.addEventListener("click", () => setChapter(3));

yesBtn.addEventListener("click", () => {
  replyBox.textContent =
    "Tu viens de me rendre vraiment heureux, Wendy. Bienvenue dans notre histoire.";
});

thinkBtn.addEventListener("click", () => {
  replyBox.textContent =
    "Pas de pression. Prends le temps qu'il te faut — ma sincérité, elle, ne bouge pas.";
});

restartBtn.addEventListener("click", () => {
  clearInterval(typingTimer);
  typedLine.textContent = "";
  replyBox.textContent = "";
  setChapter(1);
});


