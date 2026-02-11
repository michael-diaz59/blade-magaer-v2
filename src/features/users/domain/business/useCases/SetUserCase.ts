import type { Result } from "../../../../../core/helpers/Result"
import type { UserGateway } from "../../infraestructure/UserGateway"
import type { User } from "../entities/User"

export type SetUserError =
    | { code: "NETWORK_ERROR" }
    | { code: "UNKNOWN_ERROR" }


export interface SetUserInput {
    user: User
}

export interface SetUserOutput {
    state: Result<null, SetUserError>
}

/**permite setear los datos del perfil del usuario*/
export class SetUserCase {
    private userRepository: UserGateway

    constructor(
        userRepository: UserGateway
    ) {
        this.userRepository = userRepository
    }

    /**permite setear los datos del perfil del usuario*/
    async execute(input: SetUserInput): Promise<SetUserOutput> {
        return await this.userRepository.setUser(
            input
        )
    }

}