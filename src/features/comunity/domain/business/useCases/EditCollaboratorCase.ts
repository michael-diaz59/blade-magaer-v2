import { type Result } from "../../../../../core/helpers/Result"
import type { ComunityGateway } from "../../infraestructure/ComunityGateway"

export interface EditCollaboratorInput {
    idCollaborator: string
    idComunity: string

}

/**el @param code ="PERMISSION_DENIED" solo se refiere a que se intento eliminar un usuario sin ser admin de la comunidad */
export type EditCollaboratorError =
    | { code: "NETWORK_ERROR" }
    | { code: "UNKNOWN_ERROR" }
    | { code: "PERMISSION_DENIED" }

export interface EditCollaboratorOutput {
    id: null
}

/**permite editar un colaborador*/
export class EditCollaboratorCase {
    private userRepository: ComunityGateway

    constructor(
        userRepository: ComunityGateway
    ) {
        this.userRepository = userRepository
    }

    /**permite editar un colaborador*/
    async execute(input: EditCollaboratorInput): Promise<Result<EditCollaboratorOutput, EditCollaboratorError>> {
        // Implementation to get user details


        return await this.userRepository.EditCollaborator(
            input
        )
    }

}