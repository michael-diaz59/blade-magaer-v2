import type { AppDispatch } from "../../core/state/CoreRedux";
import type { UserAut } from "../domain/business/entities/UserAut";
import type { AuthState } from "./AuthEventsPort";
import { clearAuthUser, setAuthUser } from "./authSlice";

/**contiene la ruta a la implementacion de la gestion de estados de redux */
export class UserAutStateProxy implements AuthState {
  private dispatch: AppDispatch
  
  constructor(dispatch: AppDispatch) {
    this.dispatch = dispatch
  }

  setAuthenticatedUser(user: UserAut): void {
         console.log("setAuthenticatedUser")
    this.dispatch(setAuthUser(user));
  }

  clearAuthenticatedUser(): void {
    this.dispatch(clearAuthUser());
  }
}