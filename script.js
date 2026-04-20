"use strict";
window.onload = (event) => {  

const app = document.getElementById("app");
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");

// Toggle menu mobile
menuToggle.onclick = () => {
  sidebar.classList.toggle("active");
};

calculs.forEach((calcul, index) => {

  const id = "calcul-" + index;

  // 👉 Lien sidebar
  const link = document.createElement("a");
  link.href = "#" + id;
  link.innerText = calcul.titre;

  // fermer menu sur mobile après clic
  link.onclick = () => sidebar.classList.remove("active");

  sidebar.appendChild(link);

  // 👉 Bloc calcul
  const div = document.createElement("div");
  div.className = "calcul";
  div.id = id;

  div.innerHTML = `
    <h2>${calcul.titre}</h2>
    <p>${calcul.description}</p>
    <div id="inputs-${index}"></div>
    <button onclick="calculer(${index})">Calculer</button>
    <div class="resultat" id="resultat-${index}"></div>
  `;

  app.appendChild(div);

  const inputsDiv = div.querySelector(`#inputs-${index}`);

  calcul.variables.forEach(v => {
    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = `${v.label} (${v.unite})`;
    input.id = `${index}-${v.nom}`;
    inputsDiv.appendChild(input);
  });
});
}



// Calcul
function calculer(index) {
  const calcul = calculs[index];
  let valeurs = {};

  calcul.variables.forEach(v => {
    const val = document.getElementById(`${index}-${v.nom}`).value;
    valeurs[v.nom] = parseFloat(val) || 0;
  });

  const resultat = calcul.formule(valeurs);
  const res = calcul.resultat;

  document.getElementById(`resultat-${index}`).innerText =
    `${res.label} : ${resultat} ${res.unite}`;
}






/*
[
  {
    "id": "1.1.1_hook",
    "domaine": "Élasticité linéaire",
    "sous_domaine": "1.1. Élasticité",
    "formule": "σᵢⱼ = Cᵢⱼₖₗ εₖₗ",
    "description": "Loi de Hooke généralisée (tenseur de rigidité)",
    "type": "équation constitutive"
  },
  {
    "id": "1.1.1_navier",
    "domaine": "Élasticité linéaire",
    "sous_domaine": "1.1. Élasticité",
    "formule": "(λ + μ) ∇(∇·u) + μ ∇²u + f = ρ ü",
    "description": "Équations de Navier-Cauchy (équilibre)",
    "type": "équation différentielle"
  },
  {
    "id": "1.1.2_green_lagrange",
    "domaine": "Élasticité non linéaire",
    "sous_domaine": "1.1. Élasticité",
    "formule": "Eᵢⱼ = ½ (Fᵏᵢᵀ Fᵏⱼ - δᵢⱼ)",
    "description": "Déformation finie (tenseur de Green-Lagrange)",
    "type": "définition tensorielle"
  },
  {
    "id": "1.3.1_rice",
    "domaine": "Fracture dynamique",
    "sous_domaine": "1.3. Endommagement/Rupture",
    "formule": "J = ∫(W dy - Tᵢ ∂uᵢ/∂x ds)",
    "description": "Intégrale de Rice (J-integral)",
    "type": "intégrale de contour"
  },
  {
    "id": "1.5.1_hertz",
    "domaine": "Contact de Hertz",
    "sous_domaine": "1.5. Mécanique des Contacts",
    "formule": "a = (3FR/4E*)^(1/3)",
    "description": "Taille de l’aire de contact",
    "type": "formule analytique"
  }
]
*/