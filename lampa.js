export default class Lampa {
    #allapot;
    #index;

    constructor(index, allapot,szuloElem) {
        this.#index = index;
        this.#allapot = allapot;
        this.szuloElem = szuloElem;

        this.megjelenit();
        this.esemenykezelo();
    }
    megjelenit() {
        let szin= this.#allapot ? "felkapcsolva" : "";
        
        let kod = `<div class="lampa ${szin}"></div>`;
        this.szuloElem.insertAdjacentHTML("beforeend", kod);
    }

    esemenykezelo() {
        const divElem = this.szuloElem.querySelector(".lampa:last-child");
        
        divElem.addEventListener("click", () => {
            this.sajatesemeny();
        });
    }

    sajatesemeny() {
        const e = new CustomEvent("lampaKatt", { detail: this.#index });
        window.dispatchEvent(e);
    }
}
