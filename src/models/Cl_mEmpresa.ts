// Cl_mEmpresa.ts

import Cl_mTrabajador from "./Cl_mTrabajador.js";

export default class Cl_mEmpresa {
    
    private acSalario: number;
    private cntHombres: number;
    private cntTrabajadores: number;
    
    constructor() {
        this.acSalario = 0.0;
        this.cntHombres = 0;
        this.cntTrabajadores = 0;
    }

        procesarTrabajador(t: Cl_mTrabajador): void {
            this.acSalario += t.salarioT();
            this.cntTrabajadores++;
            if(t.esHombre()) {
                this.cntHombres++;
            }
        }

        montoNomina(): number {
            return this.acSalario;
        }

        porcentajeHombres(): number {
            if(this.cntTrabajadores === 0) {
                return 0;
            }
            return (this.cntHombres / this.cntTrabajadores) * 100;
        }
}