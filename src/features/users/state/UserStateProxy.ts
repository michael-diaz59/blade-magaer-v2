
import type { AppDispatch } from "../../../core/state/CoreRedux";
import type { User } from "../domain/business/entities/User";
import type { UserState } from "../domain/infraestructure/UserState";
import { clearUser, setUser } from "./reduxToolkit/userSliceRedux.ts";

export class UserStateProxy implements UserState {
  private dispatch: AppDispatch
  constructor( dispatch: AppDispatch) {
    this.dispatch = dispatch
  }

    setUser(user: User): void {
        this.dispatch(setUser(user));
    }
    clearUser(): void {
        this.dispatch(clearUser());
    }

}