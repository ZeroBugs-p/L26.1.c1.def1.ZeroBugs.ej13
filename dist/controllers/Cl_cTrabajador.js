// Cl_cTrabajador.ts
import Cl_mTrabajador from "../models/Cl_mTrabajador.js";
export default class Cl_cTrabajador {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnclick());
        this.vista.onAceptar(() => this.btAceptarOnclick());
    }
    solicitarWorker(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnclick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnclick() {
        this.callback(new Cl_mTrabajador({
            nombre: this.vista.nombre,
            horasR: this.vista.horasR,
            horasE: this.vista.horasE,
            genero: this.vista.genero
        }));
        this.vista.ocultar();
    }
}
