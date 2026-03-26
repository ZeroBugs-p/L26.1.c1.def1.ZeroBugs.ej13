// Cl_cTrabajador.ts

import Cl_mTrabajador from "../models/Cl_mTrabajador.js";
import { I_vTrabajador } from "../interfaces/I_vTrabajador.js";

export default class Cl_cTrabajador {
    private vista: I_vTrabajador;
    private callback!: (trabajador: Cl_mTrabajador | null ) => void;

    constructor(vista: I_vTrabajador) {
        this.vista = vista;
        this.vista.onCancelar (() => this.btCancelarOnclick());
        this.vista.onAceptar (() => this.btAceptarOnclick());
    }

    solicitarWorker(callback: (worker: Cl_mTrabajador | null) => void) {
        this.callback = callback;
        this.vista.mostrar();
    }

    private btCancelarOnclick() {
        this.callback(null);
        this.vista.ocultar();
    }

    private btAceptarOnclick() {
        this.callback(new Cl_mTrabajador({
            nombre: this.vista.nombre, 
            horasR: this.vista.horasR, 
            horasE: this.vista.horasE,
            genero: this.vista.genero
        }));
        this.vista.ocultar();
    }
}