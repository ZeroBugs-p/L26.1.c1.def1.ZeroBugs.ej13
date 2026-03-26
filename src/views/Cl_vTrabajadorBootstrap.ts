// Cl_vTrabajadorBootstrap.ts

import { I_vTrabajador } from "../interfaces/I_vTrabajador.js";
declare var bootstrap: any;

export default class Cl_vTrabajadorBootstrap implements I_vTrabajador{
    private inNombre: HTMLInputElement;
    private inHoraR: HTMLInputElement;
    private inHoraE: HTMLInputElement;
    private inGenero: HTMLInputElement;
    private btCancelar: HTMLButtonElement;
    private btAceptar: HTMLButtonElement;
    private modal: any;

    constructor() {
        this.inNombre = document.getElementById("worker_inNombre") as HTMLInputElement;
        this.inHoraR = document.getElementById("worker_inHorasR") as HTMLInputElement;
        this.inHoraE = document.getElementById("worker_inHorasE") as HTMLInputElement;
        this.inGenero = document.getElementById("worker_inGenero") as HTMLInputElement;
        this.btCancelar = document.getElementById("worker_btCancelar") as HTMLButtonElement;
        this.btAceptar = document.getElementById("worker_btAceptar") as HTMLButtonElement;

        const elementoModal = document.getElementById("worker");
        this.modal = new bootstrap.Modal(elementoModal);
    }

    get nombre(): string {
        return this.inNombre.value;
    }

    get horasR(): number {
        return +this.inHoraR.value;
    }

    get horasE(): number {
        return +this.inHoraE.value;
    }

    get genero(): string {
        return this.inGenero.value;
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }

    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }

    mostrar(): void {
        this.inNombre.value = "";
        this.inHoraR.value = "";
        this.inHoraE.value = "";
        this.inGenero.value = "";
        this.modal.show();
    }

    ocultar(): void {
        this.modal.hide();
    }
}