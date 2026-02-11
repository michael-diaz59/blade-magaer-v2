
import type { AppDispatch } from "../../../core/state/CoreRedux";
import type { Comunity } from "../domain/business/entities/comunity";
import type { ComunityState } from "../domain/infraestructure/ComunityState";
import { clearComunity, setComunity } from "./ComunityStateRedux";

export class ComunityStateProxy implements ComunityState {
    private readonly dispatch: AppDispatch
    constructor(dispatch: AppDispatch) {
        this.dispatch = dispatch
    }

    setComunity(comunity: Comunity): void {
        this.dispatch(setComunity(comunity));
    }
    clearComunity(): void {
        this.dispatch(clearComunity());
    }

}
