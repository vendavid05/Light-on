import Tabla from "./tabla.js";
import { LAMPALISTA } from "./adat.js";

const jatekterELEM = document.querySelector(".jatekter");
const gombELEM = document.querySelector("#gomb");
const eredmenyELEM = document.querySelector("#eredmeny");

let aktualisAllapot = [];

const szomszedok = {
    0: [1, 3],
    1: [0, 2, 4],
    2: [1, 5], 
    3: [0, 4, 6],
    4: [1, 3, 5, 7],
    5: [2, 4, 8],
    6: [3, 7],
    7: [4, 6, 8], 
    8: [5, 7] 
};

function jatekIndit() {
    aktualisAllapot = [...LAMPALISTA]; 

    for (let i = 0; i < aktualisAllapot.length; i++) {
        if (Math.random() < 0.2) { 
            aktualisAllapot[i] = true;
        }
    }

    new Tabla(aktualisAllapot, jatekterELEM);
    statisztikaFrissit(); 
}

window.addEventListener("lampaKatt", (event) => {
    let index = event.detail; 
    aktualisAllapot[index] = !aktualisAllapot[index];
    let aktualisSzomszedok = szomszedok[index];
    aktualisSzomszedok.forEach(szomszedIndex => {
        aktualisAllapot[szomszedIndex] = !aktualisAllapot[szomszedIndex];
    });

    new Tabla(aktualisAllapot, jatekterELEM);
    statisztikaFrissit();
});

function statisztikaFrissit() {
    let lekapcsoltDarab = aktualisAllapot.filter(allapot => allapot === false).length;
    eredmenyELEM.innerHTML = lekapcsoltDarab;

    if (lekapcsoltDarab === 9) {
        alert("Hurrá, meghosszabbítottad a Föld életét!");
    }
}

gombELEM.addEventListener("click", () => {
    jatekIndit();
});

jatekIndit();