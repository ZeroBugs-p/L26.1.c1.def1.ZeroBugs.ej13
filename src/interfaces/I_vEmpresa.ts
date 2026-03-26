// I_vEmpresa.ts

export interface I_vEmpresa {
    onNewWorker(callback: () => void): void;
    reportar({nombre, salario, montoNomina, porcentajeHombres}: {nombre: string, salario: number, montoNomina: number, porcentajeHombres: number}): void;
}