
import type { Result } from "../../../../core/helpers/Result"
import type { UserAutGateway } from "../../infraestructure/UserAutGateway"
import type { UserAut } from "../entities/UserAut"



export type logInInput = {
    userAut: UserAut
}

export type logInOutput = | { code: "succesfull" } | { code: "wrong credentials" }

export type logInError = | { code: "unknow error" } | { code: "internet error" }



export class logInCase {


    private gateway: UserAutGateway

    constructor(gateway: UserAutGateway){
        this.gateway = gateway
    }

    async execute(input: logInInput): Promise<Result<logInOutput, logInError>> {
        return  this.gateway.logIn(input)
    }
}