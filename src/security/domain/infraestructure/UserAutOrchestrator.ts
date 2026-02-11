import { fail, ok, type Result } from "../../../core/helpers/Result"
import { UserAutRepoFirebase } from "../../repository/UserAutRepoFirebase"
import { logInCase, type logInError, type logInInput, type logInOutput } from "../business/useCases/LogInCase"
import { LogOutCase, type LogOutError, type LogOutInput, type LogOutOutput } from "../business/useCases/LogOutCase"
import type { UserAutGateway } from "./UserAutGateway"

export default class UserAutOrchestrator {

  private logInCase: logInCase
  private logOutCase: LogOutCase


  constructor(
  ) {
    const repository: UserAutGateway=new UserAutRepoFirebase()
    this.logInCase= new logInCase(repository)
    this.logOutCase = new LogOutCase(repository)
  }


  /**log in con correo y contraseña*/
  async logInEmailPassword(input: logInInput): Promise<Result<logInOutput, logInError>> {
    const user =  await this.logInCase.execute(input)
    if (!user.ok) {
      return fail(user.error)
    }
    return user
  }

  /**cerrar sesion*/
  async logOut(getUserInput: LogOutInput): Promise<Result<LogOutOutput, LogOutError>> {
    const user= await this.logOutCase.execute(getUserInput)
    if (!user.ok) {
      return fail(user.error)
    }

    return ok({code:user.value.code})
  }
}