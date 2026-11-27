const bonnesReponses = {
  q1: "b",
  q2: "c",
  q3: "prevent",
  q4: "value"
};

const resultats = [];
const quizForm = document.forms["quiz"];
const scoreEl = document.getElementById("score");
const palmaresEl = document.getElementById("palmares");
const joueurChamp = quizForm.elements["joueur"];
const blocsQuestions = document.querySelectorAll(".question");

joueurChamp.addEventListener("focus", () => {
  joueurChamp.classList.add("actif");
});

joueurChamp.addEventListener("blur", () => {
  joueurChamp.classList.remove("actif");
});

quizForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const prenom = joueurChamp.value.trim();

  if (prenom === "") {
    scoreEl.textContent = "Veuillez saisir votre prénom.";
    scoreEl.className = "erreur";
    return;
  }

  let score = 0;

  for (const q in bonnesReponses) {
    let reponseUtilisateur = quizForm.elements[q].value;
    let bonneReponse = bonnesReponses[q];

    if (q === "q4") {
      reponseUtilisateur = reponseUtilisateur.trim().toLowerCase();
      bonneReponse = bonneReponse.toLowerCase();
    }

    const bloc = document.getElementById("bloc-" + q);

    if (reponseUtilisateur === bonneReponse) {
      score++;
      bloc.className = "question juste";
    } else {
      bloc.className = "question faux";
    }
  }

  scoreEl.textContent = prenom + ": " + score + "/4";
  scoreEl.className = "";

  resultats.push({ joueur: prenom, score: score });
  resultats.sort((a, b) => b.score - a.score);

  let htmlPalmares = "";
  for (const item of resultats) {
    htmlPalmares += "<li>" + item.joueur + ": " + item.score + "/4</li>";
  }
  palmaresEl.innerHTML = htmlPalmares;
});

quizForm.addEventListener("reset", () => {
  scoreEl.textContent = "";
  scoreEl.className = "";

  for (const bloc of blocsQuestions) {
    bloc.classList.remove("juste");
    bloc.classList.remove("faux");
  }
});