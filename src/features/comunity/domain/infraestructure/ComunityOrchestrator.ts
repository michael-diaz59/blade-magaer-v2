
import { fail, ok, type Result } from "../../../../core/helpers/Result"
import { ComunityRepoFirebase } from "../../repository/ComunityRepoFirebase"
import { CreateComunityCase, type CreateComunityError, type CreateComunityInput, type CreateComunityOutput } from "../business/useCases/CreateComunityCase"
import { AddCollaboratorCase, type AddCollaboratorError, type AddCollaboratorInput, type AddCollaboratorOutput } from "../business/useCases/AddCollaboratorCase"
import { EditComunityCase, type EditComunityCaseError, type EditComunityCaseInput, type EditComunityCaseOutput } from "../business/useCases/EditComunityCase"
import { EditCollaboratorCase, type EditCollaboratorError, type EditCollaboratorInput, type EditCollaboratorOutput } from "../business/useCases/EditCollaboratorCase"
import { DeleteCollaboratorsCase, type DeleteCollaboratorsError, type DeleteCollaboratorsInput, type DeleteCollaboratorsOutput } from "../business/useCases/DeleteCollaboratorsCase"
import { GetComunityCase, type GetComunityError, type GetComunityInput } from "../business/useCases/GetComunityCase"
import { GetComunityByUserCase, type GetComunityByUserError, type GetComunityByUserInput, type GetComunityByUserOutput } from "../business/useCases/GetComunityByUserCase"
import type { Comunity, ComunityLite } from "../business/entities/comunity"
import type { ComunityGateway } from "./ComunityGateway"



export default class ComunityOrchestrator {

    private readonly getComunityCase: GetComunityCase
    private readonly getComunityByUserCase: GetComunityByUserCase
    private readonly createComunityCase: CreateComunityCase
    private readonly addCollaboratorCase: AddCollaboratorCase
    private readonly editComunityCase: EditComunityCase
    private readonly editCollaboratorCase: EditCollaboratorCase
    private readonly deleteCollaboratorsCase: DeleteCollaboratorsCase


    constructor(
    ) {
        const repository: ComunityGateway = new ComunityRepoFirebase()
        this.getComunityCase = new GetComunityCase(repository)
        this.getComunityByUserCase = new GetComunityByUserCase(repository)
        this.createComunityCase = new CreateComunityCase(repository)
        this.addCollaboratorCase = new AddCollaboratorCase(repository)
        this.editComunityCase = new EditComunityCase(repository)
        this.editCollaboratorCase = new EditCollaboratorCase(repository)
        this.deleteCollaboratorsCase = new DeleteCollaboratorsCase(repository)
    }


    /**Obtiene una comunidad por su id */
    async getComunity(getComunityInput: GetComunityInput): Promise<Result<Comunity | null, GetComunityError>> {
        const comunity: Result<Comunity | null, GetComunityError> = (await this.getComunityCase.execute(getComunityInput)).state
        if (!comunity.ok) {
            return fail(comunity.error)
        }

        return ok<Comunity | null>(comunity.value)
    }

    /**Obtiene todas las comunidades a las que pertenece un usuario */
    async getComunityByUser(input: GetComunityByUserInput): Promise<Result<GetComunityByUserOutput, GetComunityByUserError>> {
        const result: Result<GetComunityByUserOutput, GetComunityByUserError> = (await this.getComunityByUserCase.execute(input))
        if (!result.ok) {
            return fail(result.error)
        }

        return ok(result.value)
    }


    /**Crea una nueva comunidad en la bd */
    async createComunity(input: CreateComunityInput): Promise<Result<CreateComunityOutput, CreateComunityError>> {
        const result: Result<CreateComunityOutput, CreateComunityError> = await this.createComunityCase.execute(input)
        if (!result.ok) {
            return fail(result.error)
        }
        return ok(result.value)
    }

    /**Añade un colaborador a la comunidad*/
    async addCollaborator(input: AddCollaboratorInput): Promise<Result<AddCollaboratorOutput, AddCollaboratorError>> {
        const result: Result<AddCollaboratorOutput, AddCollaboratorError> = await this.addCollaboratorCase.execute(input)
        if (!result.ok) {
            return fail(result.error)
        }
        return ok(result.value)
    }

    /**Edita los datos de una comunidad*/
    async editComunity(input: EditComunityCaseInput): Promise<Result<EditComunityCaseOutput, EditComunityCaseError>> {
        const result: Result<EditComunityCaseOutput, EditComunityCaseError> = await this.editComunityCase.execute(input)
        if (!result.ok) {
            return fail(result.error)
        }
        return ok(result.value)
    }

    /**Edita un colaborador de la comunidad*/
    async editCollaborator(input: EditCollaboratorInput): Promise<Result<EditCollaboratorOutput, EditCollaboratorError>> {
        const result: Result<EditCollaboratorOutput, EditCollaboratorError> = await this.editCollaboratorCase.execute(input)
        if (!result.ok) {
            return fail(result.error)
        }
        return ok(result.value)
    }

    /**Elimina un colaborador de la comunidad*/
    async deleteCollaborator(input: DeleteCollaboratorsInput): Promise<Result<DeleteCollaboratorsOutput, DeleteCollaboratorsError>> {
        const result: Result<DeleteCollaboratorsOutput, DeleteCollaboratorsError> = await this.deleteCollaboratorsCase.execute(input)
        if (!result.ok) {
            return fail(result.error)
        }
        return ok(result.value)
    }
}
