const titre = document.getElementById("titre");
const infos = document.getElementsByClassName("info");
const ateliers = document.querySelectorAll(".atelier");

console.log(titre.textContent);
console.log("Paragraphes info :", infos.length);
console.log("Ateliers :", ateliers.length);

console.log("Images :", document.images.length);
console.log("Liens :", document.links.length);
console.log("Formulaires :", document.forms.length);

titre.textContent = "Le club informatique - Inscriptions 2026";
infos[1].innerHTML = "Salle <b>B12</b>, bâtiment A";

for (const info of infos) {
  info.classList.add("important");
}
console.log(infos[0].className);

const choix = document.getElementById("choix");

for (const atelier of ateliers) {
  atelier.addEventListener("click", (e) => {
    e.target.classList.add("choisi");
    choix.textContent = "Atelier choisi : " + e.target.textContent;
  });
}

document.addEventListener("keydown", (e) => {
  console.log(e.key);
  if (e.key === "Escape") {
    choix.textContent = "Aucun atelier choisi";
  }
});

const form = document.forms["inscription"];
const message = document.getElementById("message");

console.log(form.elements.length);

form.elements["niveau"].addEventListener("change", (e) => {
  message.textContent = "Niveau choisi : " + e.target.options[e.target.selectedIndex].text;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const prenom = form.elements["prenom"].value.trim();
  const charte = form.elements["charte"].checked;

  if (prenom === "") {
    message.textContent = "Le prénom est obligatoire.";
    message.className = "erreur";
  } else if (!charte) {
    message.textContent = "Vous devez accepter la charte.";
    message.className = "erreur";
  } else {
    message.textContent = "Bienvenue " + prenom + " !";
    message.className = "succes";
  }
});