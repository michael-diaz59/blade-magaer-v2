// application/auth/ListenAuthChangesUseCase.ts

import type UserOrchestrator from "../../../../features/users/domain/infraestructure/UserOrchestrator"
import type { UserState } from "../../../../features/users/domain/infraestructure/UserState"
import type { AuthSystemState, AuthState } from "../../../events/AuthEventsPort"
import type { UserAut } from "../entities/UserAut"


/**caso de uso para la escucha en cambios de estado en el sistema de autenticacion*/
export class ListenAuthChangesUseCase {

  private authEvents: AuthSystemState
  private userState: UserState
  private autState: AuthState
  private userOrchestrator: UserOrchestrator

  constructor(
    authEvents: AuthSystemState,
    userState: UserState,
    userOrchestrator: UserOrchestrator,
    autState: AuthState
  ) {
    this.userOrchestrator = userOrchestrator
    this.authEvents = authEvents
    this.userState = userState
    this.autState = autState
  }

  /** si no le llega un usuario hace limpieza del usuario en el gestor de estado de aut y user, si llega obtiene la informacion completa del usuario para setearlo en el estado de aut y user */
  start() {
    return this.authEvents.onAuthStateChanged(async (user: UserAut | null) => {
      if (!user) {
        this.cleanUser()
        return
      }

      console.log("onAuthStateChanged")

      const getUser = await this.userOrchestrator.getUser({ id: user.uid})

      //con este if evitamos que usuarios incompletos puedan seguir un login normal ya que aun si se autentican su estado de autenticado no se lanzaria al gestor de estados de la ui(reudx)
      console.log(getUser)
      if (getUser.ok && getUser.value != null) {
        console.log("autState")
        getUser.value.correo=user.correo
        this.userState.setUser(
          getUser.value
        )
        this.autState.setAuthenticatedUser(user)
        return
      }
      this.cleanUser()
    })
  }

  private cleanUser() {
    this.userState.clearUser()
    this.autState.clearAuthenticatedUser()
  }
}
