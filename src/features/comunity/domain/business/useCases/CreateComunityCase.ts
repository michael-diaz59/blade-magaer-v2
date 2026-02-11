import { fail, type Result } from "../../../../../core/helpers/Result"
import type { ComunityGateway } from "../../infraestructure/ComunityGateway"
import type { Comunity } from "../entities/comunity"



/**datos de la comunidad a crear */
export interface CreateComunityInput {
    comunity: Comunity
}


export type CreateComunityError =
    | { code: "NETWORK_ERROR" }
    | { code: "UNKNOWN_ERROR" }
    | { code: "UserNotFound" }
    | { code: "INVALID_COMMUNITY_NAME" }


/**@param id es el id generado para la comuidad creada */
export interface CreateComunityOutput {
    id: string
}

/**permite obtener los datos del perfil del usuario*/
export class CreateComunityCase {
    private userRepository: ComunityGateway

    constructor(
        userRepository: ComunityGateway
    ) {
        this.userRepository = userRepository
    }

    /**permite obtener los datos del perfil del usuario
     * @returns si es nulo quiere decir que aunque las credenciales de usuario esten en el sistema de autenticacion, el usuario no esta activo en el sistema */
    async execute(input: CreateComunityInput): Promise<Result<CreateComunityOutput, CreateComunityError>> {
        // Implementation to get user details
        if(!this.isNameValid(input.comunity.name)){
            return fail({ code: "INVALID_COMMUNITY_NAME" })
        }
        return await this.userRepository.CreateComunity(
            input
        )
    }

    private isNameValid(name:string): boolean{
         if (name.length < 2) {
            return false
        }
        return true
    }

}