// Cl_mTrabajador.ts
export default class Cl_mTrabajador {
    _nombre = "";
    _horasR = 0;
    _horasE = 0;
    _genero = "";
    constructor({ nombre, horasR, horasE, genero } = { nombre: "", horasR: 0, horasE: 0, genero: "" }) {
        this.nombre = nombre;
        this.horasR = horasR;
        this.horasE = horasE;
        this.genero = genero;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set horasR(hT) {
        if (hT < 0) {
            throw new Error("Solo Se acceptan Horas Positivas");
        }
        this._horasR = +hT;
    }
    get horasR() {
        return this._horasR;
    }
    set horasE(hE) {
        if (hE < 0) {
            throw new Error("Solo Se acceptan Horas Positivas");
        }
        this._horasE = +hE;
    }
    get horasE() {
        return this._horasE;
    }
    set genero(g) {
        this._genero = g.toUpperCase();
    }
    get genero() {
        return this._genero;
    }
    esHombre() {
        return this._genero === "M";
    }
    salarioR() {
        return this._horasR * 10;
    }
    salirioE() {
        return this._horasE * 25;
    }
    salarioT() {
        return this.salarioR() + this.salirioE();
    }
}
