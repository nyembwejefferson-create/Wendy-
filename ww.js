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

const copyRow = document.getElementById("copyRow");
const copyReplyBtn = document.getElementById("copyReplyBtn");
const copyFeedback = document.getElementById("copyFeedback");

let lastChoiceText = "";

function revealCopy(choiceText) {
  lastChoiceText = choiceText;
  copyFeedback.textContent = "";
  copyRow.classList.remove("hidden");
}

yesBtn.addEventListener("click", () => {
  replyBox.textContent =
    "Tu viens de me rendre vraiment heureux, Wendy. Bienvenue dans notre histoire.";
  revealCopy("Oui, je veux qu'on soit en couple.");
});

thinkBtn.addEventListener("click", () => {
  replyBox.textContent =
    "Pas de pression. Prends le temps qu'il te faut — ma sincérité, elle, ne bouge pas.";
  revealCopy("Laisse-moi un peu de temps pour réfléchir.");
});

copyReplyBtn.addEventListener("click", async () => {
  if (!lastChoiceText) return;
  try {
    await navigator.clipboard.writeText(lastChoiceText);
    copyFeedback.textContent = "Réponse copiée — tu peux me l'envoyer.";
  } catch {
    copyFeedback.textContent = "Copie auto indisponible, fais une capture d'écran.";
  }
});

// Dans restartBtn, ajoute aussi :
// lastChoiceText = "";
// copyFeedback.textContent = "";
// copyRow.classList.add("hidden");

