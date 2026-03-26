// Cl_vEmpresaBootstrap.ts

import { I_vEmpresa } from "../interfaces/I_vEmpresa.js";

export default class Cl_vEmpresaBootstrap implements I_vEmpresa {
    private lblNombre: HTMLElement;
    private lblSalario: HTMLElement;
    private lblMontoNomina: HTMLElement;
    private lblPorcentajeHombres: HTMLElement;
    private btNewWorker: HTMLButtonElement;
    private vista: HTMLElement;

    constructor() {
        this.vista = document.getElementById("app-bootstrap") as HTMLElement;
        this.lblNombre = document.getElementById("body_lblNombre") as HTMLElement;
        this.lblSalario = document.getElementById("body_lblSalario") as HTMLElement;
        this.lblMontoNomina = document.getElementById("body_lblMontoNomina") as HTMLElement;
        this.lblPorcentajeHombres = document.getElementById("body_lblPorcentajeHombres") as HTMLElement;
        this.btNewWorker = document.getElementById("body_btNewWorker") as HTMLButtonElement;
    }
    
    onNewWorker(callback: () => void): void {
        this.btNewWorker.onclick = callback;
    }

    reportar({nombre, salario, montoNomina, porcentajeHombres}: {nombre: string, salario: number, montoNomina: number, porcentajeHombres: number}): void {
        this.lblNombre!.innerHTML = nombre;
        this.lblSalario!.innerHTML = salario.toString();
        this.lblMontoNomina!.innerHTML = montoNomina.toString();
        this.lblPorcentajeHombres!.innerHTML = porcentajeHombres.toFixed(2);
    }
}