import type { Comunity } from "../business/entities/comunity";

/** puerto para indicar las acciones en la gestion de estado de comunity */
export interface ComunityState {
    setComunity(comunity: Comunity): void;
    clearComunity(): void;
}
