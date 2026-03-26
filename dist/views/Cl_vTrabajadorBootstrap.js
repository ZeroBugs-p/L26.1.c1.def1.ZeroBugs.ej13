// Cl_vTrabajadorBootstrap.ts
export default class Cl_vTrabajadorBootstrap {
    inNombre;
    inHoraR;
    inHoraE;
    inGenero;
    btCancelar;
    btAceptar;
    modal;
    constructor() {
        this.inNombre = document.getElementById("worker_inNombre");
        this.inHoraR = document.getElementById("worker_inHorasR");
        this.inHoraE = document.getElementById("worker_inHorasE");
        this.inGenero = document.getElementById("worker_inGenero");
        this.btCancelar = document.getElementById("worker_btCancelar");
        this.btAceptar = document.getElementById("worker_btAceptar");
        const elementoModal = document.getElementById("worker");
        this.modal = new bootstrap.Modal(elementoModal);
    }
    get nombre() {
        return this.inNombre.value;
    }
    get horasR() {
        return +this.inHoraR.value;
    }
    get horasE() {
        return +this.inHoraE.value;
    }
    get genero() {
        return this.inGenero.value;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        this.inNombre.value = "";
        this.inHoraR.value = "";
        this.inHoraE.value = "";
        this.inGenero.value = "";
        this.modal.show();
    }
    ocultar() {
        this.modal.hide();
    }
}
