// Cl_mEmpresa.ts
export default class Cl_mEmpresa {
    acSalario;
    cntHombres;
    cntTrabajadores;
    constructor() {
        this.acSalario = 0.0;
        this.cntHombres = 0;
        this.cntTrabajadores = 0;
    }
    procesarTrabajador(t) {
        this.acSalario += t.salarioT();
        this.cntTrabajadores++;
        if (t.esHombre()) {
            this.cntHombres++;
        }
    }
    montoNomina() {
        return this.acSalario;
    }
    porcentajeHombres() {
        if (this.cntTrabajadores === 0) {
            return 0;
        }
        return (this.cntHombres / this.cntTrabajadores) * 100;
    }
}
