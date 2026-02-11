import type { UserAut } from "../domain/business/entities/UserAut"


export type Unsubscribe = () => void


/** puerto para la gestion de estados de autenticacion del sistema de seguridad*/
export interface AuthSystemState {
  onAuthStateChanged(
    callback: (user: UserAut | null) => void
  ): Unsubscribe
}

/**puerto encargado de expresar la gestion de estado de autenticacion para la ui*/
export interface AuthState {
  setAuthenticatedUser(user: UserAut): void;
  clearAuthenticatedUser(): void;
}

