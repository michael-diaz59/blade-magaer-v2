import type { Result } from "../../../../../core/helpers/Result"
import type { ComunityGateway } from "../../infraestructure/ComunityGateway"
import type { ComunityLite } from "../entities/comunity"

export type GetComunityByUserError =
    | { code: "NETWORK_ERROR" }
    | { code: "UNKNOWN_ERROR" }
    | { code: "USER_NOT_FOUND" }

/**userId es el id del usuario en el sistema de autenticación */
export interface GetComunityByUserInput {
    userId: string
}

export interface GetComunityByUserOutput {
    state: ComunityLite[]
}

/**permite obtener todas las comunidades a las que pertenece un usuario*/
export class GetComunityByUserCase {
    private readonly comunityRepository: ComunityGateway

    constructor(
        comunityRepository: ComunityGateway
    ) {
        this.comunityRepository = comunityRepository
    }

    /**permite obtener todas las comunidades de un usuario
     * @returns un array de ComunityLite, puede estar vacío si el usuario no pertenece a ninguna comunidad */
    async execute(input: GetComunityByUserInput): Promise<Result<GetComunityByUserOutput, GetComunityByUserError>> {
        return await this.comunityRepository.getComunityByUser(
            input,
        )
    }

}
