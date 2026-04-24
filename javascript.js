//EX1
let nombre1 = prompt("Entrez le premier nombre:");
let nombre2 = prompt("Entrez le deuxième nombre:");

nombre1 = parseFloat(nombre1);
nombre2 = parseFloat(nombre2);

if (isNaN(nombre1) || isNaN(nombre2)) {
    console.log("Saisir des nombres valides");
} else {
    console.log("Somme: " + (nombre1 + nombre2));
    console.log("Différence: " + (nombre1 - nombre2));
    console.log("Produit: " + (nombre1 * nombre2));

    if (nombre2 !== 0) {
        console.log("Quotient: " + (nombre1 / nombre2));
    } else {
        console.log("Division par zéro impossible");
    }
}

//EX2
let nombreSecret = Math.floor(Math.random() * 10) + 1;
let tentative;
let compteur = 0;

do {
    tentative = parseInt(prompt("Devinez un nombre entre 1 et 10:"));
    compteur++;

    if (tentative > nombreSecret) {
        alert("Trop grand");
    } else if (tentative < nombreSecret) {
        alert("Trop petit");
    } else {
        alert("Bravo ! Vous avez trouvé en " + compteur + " tentatives");
    }

} while (tentative !== nombreSecret);

//EX3
function lancerQuiz() {
    let QUESTIONS = [
        ["Combien d'années dure la licence à l'université au Maroc ?", "3"],
        ["Après la licence, quel diplôme vient ensuite ?", "Master"],
        ["Quelle est la note minimale pour valider une matière sur 20 ?", "10"],
        ["Combien d'années dure le master ?", "2"],
        ["Peut-on passer en master sans licence ?", "Non"]
    ];

    let score = 0;

    for (let i = 0; i < QUESTIONS.length; i++) {
        let reponse = prompt(QUESTIONS[i][0]);

        if (reponse === QUESTIONS[i][1]) {
            alert("Bonne réponse");
            score++;
        } else {
            alert("Mauvaise réponse");
        }
    }

    alert("Vous avez répondu correctement à " + score + " questions sur " + QUESTIONS.length);
}
