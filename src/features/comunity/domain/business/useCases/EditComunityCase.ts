import { type Result } from "../../../../../core/helpers/Result"
import type { ComunityGateway } from "../../infraestructure/ComunityGateway"
import type { Comunity } from "../entities/comunity"

export interface EditComunityCaseInput {
    idCollaborator: string
    comunity: Comunity

}

/**el @param code ="PERMISSION_DENIED" solo se refiere a que se intento eliminar un usuario sin ser admin de la comunidad */
export type EditComunityCaseError =
    | { code: "NETWORK_ERROR" }
    | { code: "UNKNOWN_ERROR" }
    | { code: "PERMISSION_DENIED" }

export interface EditComunityCaseOutput {
    id: null
}

/**permite editar un colaborador*/
export class EditComunityCase {
    private userRepository: ComunityGateway

    constructor(
        userRepository: ComunityGateway
    ) {
        this.userRepository = userRepository
    }

    /**permite editar un colaborador*/
    async execute(input: EditComunityCaseInput): Promise<Result<EditComunityCaseOutput, EditComunityCaseError>> {
        // Implementation to get user details


        return await this.userRepository.editComunity(
            input
        )
    }

}