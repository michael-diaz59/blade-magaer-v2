import type { Result } from "../../../../core/helpers/Result"
import type { UserAutGateway } from "../../infraestructure/UserAutGateway"


export type LogOutInput = {
    state:string | undefined
}

export type LogOutOutput = | { code: "succesfull" }

export type LogOutError = | { code: "unknow error" } | { code: "internet error" }

export class LogOutCase {

    private gateway: UserAutGateway

    constructor(gateway: UserAutGateway){
        this.gateway = gateway
    }

    async execute(input: LogOutInput): Promise<Result<LogOutOutput, LogOutError>> {
        return  this.gateway.logOut(input)
    }
}
