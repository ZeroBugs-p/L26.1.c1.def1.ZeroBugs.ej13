// I_vTrabajador.ts

export interface I_vTrabajador {
    get nombre(): string;
    get horasR(): number;
    get horasE(): number;
    get genero(): string;

    mostrar(): void;
    ocultar(): void;

    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
}