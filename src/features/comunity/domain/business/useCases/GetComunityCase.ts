import type { Result } from "../../../../../core/helpers/Result"
import type { ComunityGateway } from "../../infraestructure/ComunityGateway"
import type { Comunity } from "../entities/comunity"

export type GetComunityError =
    | { code: "NETWORK_ERROR" }
    | { code: "UNKNOWN_ERROR" }

/**id es el id de la comunidad en firestore */
export interface GetComunityInput {
    id: string
}

export interface GetComunityOutput {
    state: Result<Comunity | null, GetComunityError>
}

/**permite obtener los datos de una comunidad por su id*/
export class GetComunityCase {
    private readonly comunityRepository: ComunityGateway

    constructor(
        comunityRepository: ComunityGateway
    ) {
        this.comunityRepository = comunityRepository
    }

    /**permite obtener los datos de una comunidad
     * @returns si es nulo quiere decir que la comunidad no existe en el sistema */
    async execute(getComunityInput: GetComunityInput): Promise<GetComunityOutput> {
        return await this.comunityRepository.getById(
            getComunityInput.id,
        )
    }

}
