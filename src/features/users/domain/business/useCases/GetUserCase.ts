import type { Result } from "../../../../../core/helpers/Result"
import type { UserGateway } from "../../infraestructure/UserGateway"
import type { User } from "../entities/User"

export type getUserError =
    | { code: "NETWORK_ERROR" }
    | { code: "UNKNOWN_ERROR" }

    /**id es el uid del usuario en el sistema de autenticacion */
export interface GetUserInput {
    id: string
}

export interface GetUserOutput {
    state: Result<User | null, getUserError>
}

/**permite obtener los datos del perfil del usuario*/
export class GetUserCase {
    private userRepository: UserGateway

    constructor(
        userRepository: UserGateway
    ) {
        this.userRepository = userRepository
    }

    /**permite obtener los datos del perfil del usuario
     * @returns si es nulo quiere decir que aunque las credenciales de usuario esten en el sistema de autenticacion, el usuario no esta activo en el sistema */
    async execute(getUserInput: GetUserInput): Promise<GetUserOutput> {
        // Implementation to get user details
        return await this.userRepository.getById(
            getUserInput.id,
        )
    }

}