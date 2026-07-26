function calculer() {
  const CHOIX = document.getElementById("selecteur");
  let choixValue = CHOIX.value;

  const fisrtNombre = document.getElementById("fisrt");
  const valueFisrtNombre = fisrtNombre.value;
  const secondNombre = document.getElementById("second");
  const valueSecondNombre = secondNombre.value;

  let leResultat = 0;
  if (choixValue == "addition") {
    leResultat = 1 * valueFisrtNombre + 1 * valueSecondNombre;
  } else if (choixValue == "soustraction") {
    leResultat = (1 * valueFisrtNombre) - (1 * valueSecondNombre);
  } else if (choixValue == "multiplication") {
    leResultat = (1 * valueFisrtNombre) * (1 * valueSecondNombre);
  } else if (choixValue == "division") {
    leResultat = (1 * valueFisrtNombre) / (1 * valueSecondNombre);
  } else if (choixValue == "modulo") {
    leResultat = (1 * valueFisrtNombre) % (1 * valueSecondNombre);
  }else{
    console.log("null")
  }
  

  document.getElementById("resultat").innerHTML=leResultat

}

//Les textes
console.log("bonjour DZINGA");
