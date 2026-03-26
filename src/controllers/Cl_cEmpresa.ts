// Cl_cEmpresa.ts

import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import { I_vEmpresa } from "../interfaces/I_vEmpresa.js";
import Cl_cTrabajador from "./Cl_cTrabajador.js";

export default class Cl_cEmpresa {
    private mEmpresa: Cl_mEmpresa = new Cl_mEmpresa();
    private vEmpresa: I_vEmpresa;
    private cTrabajador: Cl_cTrabajador;

    constructor(vistaEmpresa: I_vEmpresa, controladorWorker: Cl_cTrabajador) {
        this.vEmpresa = vistaEmpresa;
        this.cTrabajador = controladorWorker; 
        this.vEmpresa.onNewWorker(() => this.procesar1Worker())
    }

    private procesar1Worker(): void {
        this.cTrabajador.solicitarWorker((t) => {
            if(t!== null) {
                this.mEmpresa.procesarTrabajador(t);
                this.vEmpresa.reportar({
                    nombre: t.nombre, 
                    salario: t.salarioT(), 
                    montoNomina: this.mEmpresa.montoNomina(),
                    porcentajeHombres: this.mEmpresa.porcentajeHombres()
                });
            }
        })
    }
}