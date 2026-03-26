// Cl_mTrabajador.ts

export default class Cl_mTrabajador {

    private _nombre: string = "";
    private _horasR: number = 0;
    private _horasE: number = 0;
    private _genero: string = "";

    constructor({nombre, horasR, horasE, genero}: {nombre: string, horasR: number, horasE: number, genero: string} = 
        {nombre: "", horasR: 0, horasE: 0, genero: ""}) {

            this.nombre = nombre;
            this.horasR = horasR;
            this.horasE = horasE;
            this.genero = genero;
        }

        set nombre(n: string) {
            this._nombre = n    }

        get nombre(): string {
            return this._nombre }

        set horasR(hT: number) {
            if(hT < 0) {
                throw new Error("Solo Se acceptan Horas Positivas");    }
                this._horasR = +hT  }

        get horasR(): number {
            return this._horasR }

        set horasE(hE: number) {
            if(hE < 0) {
                throw new Error("Solo Se acceptan Horas Positivas");    }
                this._horasE = +hE  }

        get horasE(): number {
            return this._horasE }

        set genero(g: string) {
            this._genero = g.toUpperCase();
        }

        get genero(): string {
            return this._genero;
        }

        esHombre(): boolean {
            return this._genero === "M";
        }

        salarioR(): number {
            return this._horasR * 10 }

        salirioE(): number {
            return this._horasE * 25    }

        salarioT(): number {
            return this.salarioR() + this.salirioE()    }
}