const calculs = [
  {
    titre: "Effort tranchant maximal - Poutre isostatique (q uniforme)",
    description: "V_max = q L / 2",
    variables: [
      { nom: "q", label: "Charge uniformément répartie", unite: "N/m" },
      { nom: "L", label: "Portée (distance entre appuis)", unite: "m" }
    ],
    resultat: {
      label: "Effort tranchant maximal (aux appuis)",
      unite: "N"
    },
    formule: (v) => v.q * v.L / 2
  },
  {
    titre: "Moment fléchissant maximal - Poutre isostatique (q uniforme)",
    description: "M_max = q L² / 8",
    variables: [
      { nom: "q", label: "Charge uniformément répartie", unite: "N/m" },
      { nom: "L", label: "Portée", unite: "m" }
    ],
    resultat: {
      label: "Moment fléchissant maximal (au milieu)",
      unite: "N·m"
    },
    formule: (v) => v.q * Math.pow(v.L, 2) / 8
  },
  {
    titre: "Flèche maximale - Poutre isostatique (q uniforme)",
    description: "f_max = 5 q L⁴ / (384 E I)",
    variables: [
      { nom: "q", label: "Charge uniformément répartie", unite: "N/m" },
      { nom: "L", label: "Portée", unite: "m" },
      { nom: "E", label: "Module d'Young", unite: "Pa" },
      { nom: "I", label: "Moment d'inertie", unite: "m⁴" }
    ],
    resultat: {
      label: "Flèche maximale (au milieu)",
      unite: "m"
    },
    formule: (v) => 5 * v.q * Math.pow(v.L, 4) / (384 * v.E * v.I)
  },
  {
    titre: "Moment fléchissant maximal - Poutre isostatique (P centrale)",
    description: "M_max = P L / 4",
    variables: [
      { nom: "P", label: "Charge ponctuelle au centre", unite: "N" },
      { nom: "L", label: "Portée", unite: "m" }
    ],
    resultat: {
      label: "Moment fléchissant maximal (au milieu)",
      unite: "N·m"
    },
    formule: (v) => v.P * v.L / 4
  },
  {
    titre: "Flèche maximale - Poutre isostatique (P centrale)",
    description: "f_max = P L³ / (48 E I)",
    variables: [
      { nom: "P", label: "Charge ponctuelle au centre", unite: "N" },
      { nom: "L", label: "Portée", unite: "m" },
      { nom: "E", label: "Module d'Young", unite: "Pa" },
      { nom: "I", label: "Moment d'inertie", unite: "m⁴" }
    ],
    resultat: {
      label: "Flèche maximale (au milieu)",
      unite: "m"
    },
    formule: (v) => v.P * Math.pow(v.L, 3) / (48 * v.E * v.I)
  },
  {
    titre: "Moment à l'encastrement - Console (q uniforme)",
    description: "M_max = q L² / 2",
    variables: [
      { nom: "q", label: "Charge uniformément répartie", unite: "N/m" },
      { nom: "L", label: "Portée (longueur de console)", unite: "m" }
    ],
    resultat: {
      label: "Moment maximal (à l'encastrement)",
      unite: "N·m"
    },
    formule: (v) => v.q * Math.pow(v.L, 2) / 2
  },
  {
    titre: "Flèche à l'extrémité - Console (q uniforme)",
    description: "f_max = q L⁴ / (8 E I)",
    variables: [
      { nom: "q", label: "Charge uniformément répartie", unite: "N/m" },
      { nom: "L", label: "Longueur de console", unite: "m" },
      { nom: "E", label: "Module d'Young", unite: "Pa" },
      { nom: "I", label: "Moment d'inertie", unite: "m⁴" }
    ],
    resultat: {
      label: "Flèche maximale (à l'extrémité libre)",
      unite: "m"
    },
    formule: (v) => v.q * Math.pow(v.L, 4) / (8 * v.E * v.I)
  },
  {
    titre: "Pré-dimensionnement hauteur poutre BA",
    description: "h ≈ L / 10 à L / 12",
    variables: [
      { nom: "L", label: "Portée", unite: "m" }
    ],
    resultat: {
      label: "Hauteur approximative de la poutre",
      unite: "m"
    },
    formule: (v) => ({ min: v.L / 12, max: v.L / 10 })
  }
];