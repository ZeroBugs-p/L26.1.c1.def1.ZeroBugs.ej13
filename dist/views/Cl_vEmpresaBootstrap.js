// Cl_vEmpresaBootstrap.ts
export default class Cl_vEmpresaBootstrap {
    lblNombre;
    lblSalario;
    lblMontoNomina;
    lblPorcentajeHombres;
    btNewWorker;
    vista;
    constructor() {
        this.vista = document.getElementById("app-bootstrap");
        this.lblNombre = document.getElementById("body_lblNombre");
        this.lblSalario = document.getElementById("body_lblSalario");
        this.lblMontoNomina = document.getElementById("body_lblMontoNomina");
        this.lblPorcentajeHombres = document.getElementById("body_lblPorcentajeHombres");
        this.btNewWorker = document.getElementById("body_btNewWorker");
    }
    onNewWorker(callback) {
        this.btNewWorker.onclick = callback;
    }
    reportar({ nombre, salario, montoNomina, porcentajeHombres }) {
        this.lblNombre.innerHTML = nombre;
        this.lblSalario.innerHTML = salario.toString();
        this.lblMontoNomina.innerHTML = montoNomina.toString();
        this.lblPorcentajeHombres.innerHTML = porcentajeHombres.toFixed(2);
    }
}
