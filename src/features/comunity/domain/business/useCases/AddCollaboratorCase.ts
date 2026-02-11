import { fail, type Result } from "../../../../../core/helpers/Result"
import type { ComunityGateway } from "../../infraestructure/ComunityGateway"



    /**id es el uid del usuario al que se va a agregar como colaborador*/
export interface AddCollaboratorInput {
    id: string
}

export type AddCollaboratorError =
    | { code: "NETWORK_ERROR" }
    | { code: "UNKNOWN_ERROR" }
    | { code: "UserNotFound" }
    | { code: "INVALID_ID" }


/**si @param state es true se logro añadir el colaborador, si es false el colaborador no existe*/
export interface AddCollaboratorOutput {
    state: null
}

/**permite añadir un colaborador a la comunidad*/
export class AddCollaboratorCase {
    private userRepository: ComunityGateway

    constructor(
        userRepository: ComunityGateway
    ) {
        this.userRepository = userRepository
    }

    /**permite añadir un colaborador a la comunidad*/
    async execute(input: AddCollaboratorInput): Promise<Result<AddCollaboratorOutput,AddCollaboratorError>> {
         if (!this.isIdValid(input.id)) {
                    return fail({ code: "INVALID_ID" })
                }
        // Implementation to get user details
        return await this.userRepository.AddCollaborator(
            input
        )
    }

    private isIdValid(id:string): boolean{
         if (id.length < 6) {
            return false
        }
        return true
    }

}