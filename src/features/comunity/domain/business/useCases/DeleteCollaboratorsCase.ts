import {type Result } from "../../../../../core/helpers/Result"
import type { ComunityGateway } from "../../infraestructure/ComunityGateway"


export interface DeleteCollaboratorsInput {
    idCollaborator: string
    idComunity: string
}


/**el @param code ="PERMISSION_DENIED" solo se refiere a que se intento eliminar un usuario sin ser admin de la comunidad */
export type DeleteCollaboratorsError =
    | { code: "NETWORK_ERROR" }
    | { code: "UNKNOWN_ERROR" }
    | { code: "PERMISSION_DENIED" }



export interface DeleteCollaboratorsOutput {
    id: null
}

/**permite eliminar un colaborador*/
export class DeleteCollaboratorsCase {
    private userRepository: ComunityGateway

    constructor(
        userRepository: ComunityGateway
    ) {
        this.userRepository = userRepository
    }

    /**permite eliminar un colaborador*/
    async execute(input: DeleteCollaboratorsInput): Promise<Result<DeleteCollaboratorsOutput, DeleteCollaboratorsError>> {
        // Implementation to get user details
 

        return await this.userRepository.DeleteCollaborators(
            input
        )
    }


}