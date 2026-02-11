import type { Result } from "../../../core/helpers/Result";
import type { logInError, logInInput, logInOutput } from "../business/useCases/LogInCase";
import type { LogOutError, LogOutInput, LogOutOutput } from "../business/useCases/LogOutCase";

export interface UserAutGateway {
    logIn(input: logInInput):Promise<Result<logInOutput, logInError>>
    logOut(input: LogOutInput): Promise<Result<LogOutOutput, LogOutError>>
}