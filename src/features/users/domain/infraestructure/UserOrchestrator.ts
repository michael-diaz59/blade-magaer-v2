
import { fail, ok, type Result } from "../../../../core/helpers/Result"
import { UserRepoFirebase } from "../../repository/UserRepoFirebase"
import type { User } from "../business/entities/User"
import { GetUserCase, type getUserError, type GetUserInput } from "../business/useCases/GetUserCase"
import { SetUserCase, type SetUserError, type SetUserInput, type SetUserOutput } from "../business/useCases/SetUserCase"
import type { UserGateway } from "./UserGateway"



export default class UserOrchestrator {

  private getUserCase: GetUserCase
  private setUserUsecase: SetUserCase


  constructor(
  ) {
    const repository: UserGateway=new UserRepoFirebase()
    this.setUserUsecase= new SetUserCase(repository)
    this.getUserCase = new GetUserCase(repository)
  }


  /**coloca un uisuario en la bd */
  async setUser(input: SetUserInput): Promise<SetUserOutput> {
    const user: Result<null, SetUserError> =  (await this.setUserUsecase.execute(input)).state
    if (!user.ok) {
      return {state:fail(user.error)}
    }
    return {state:ok(null)}
  }

  /**obtiene un usuario por su id/uid*/
  async getUser(getUserInput: GetUserInput): Promise<Result<User | null, getUserError>> {
    const user: Result<User | null, getUserError> =  (await this.getUserCase.execute(getUserInput)).state
    if (!user.ok) {
      return fail(user.error)
    }

    return ok<User | null>(user.value)
  }
}