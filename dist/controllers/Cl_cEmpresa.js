// Cl_cEmpresa.ts
import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
export default class Cl_cEmpresa {
    mEmpresa = new Cl_mEmpresa();
    vEmpresa;
    cTrabajador;
    constructor(vistaEmpresa, controladorWorker) {
        this.vEmpresa = vistaEmpresa;
        this.cTrabajador = controladorWorker;
        this.vEmpresa.onNewWorker(() => this.procesar1Worker());
    }
    procesar1Worker() {
        this.cTrabajador.solicitarWorker((t) => {
            if (t !== null) {
                this.mEmpresa.procesarTrabajador(t);
                this.vEmpresa.reportar({
                    nombre: t.nombre,
                    salario: t.salarioT(),
                    montoNomina: this.mEmpresa.montoNomina(),
                    porcentajeHombres: this.mEmpresa.porcentajeHombres()
                });
            }
        });
    }
}
