import Lampa from "./lampa.js";

export default class Tabla {
    #lista;


constructor(lista, szuloElem) {
    this.#lista = lista;
    this.szuloElem = szuloElem;
    this.szuloElem.innerHTML = "";
        
    this.megjelenit();
}

    megjelenit() {
        this.#lista.forEach((index,allapot) => {
        new Lampa(allapot, index, this.szuloElem);
        });
    }
}



