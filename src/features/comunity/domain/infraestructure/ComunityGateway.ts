import type { Result } from "../../../../core/helpers/Result"
import type { AddCollaboratorError, AddCollaboratorInput, AddCollaboratorOutput } from "../business/useCases/AddCollaboratorCase"
import type { CreateComunityError, CreateComunityInput, CreateComunityOutput } from "../business/useCases/CreateComunityCase"
import type { DeleteCollaboratorsError, DeleteCollaboratorsInput, DeleteCollaboratorsOutput } from "../business/useCases/DeleteCollaboratorsCase"
import type { EditCollaboratorError, EditCollaboratorInput, EditCollaboratorOutput } from "../business/useCases/EditCollaboratorCase"
import type { EditComunityCaseError, EditComunityCaseInput, EditComunityCaseOutput } from "../business/useCases/EditComunityCase"
import type { GetComunityOutput } from "../business/useCases/GetComunityCase"
import type { GetComunityByUserError, GetComunityByUserInput, GetComunityByUserOutput } from "../business/useCases/GetComunityByUserCase"


export interface ComunityGateway {
    getById(comunityId: string): Promise<GetComunityOutput>
    getComunityByUser(input: GetComunityByUserInput): Promise<Result<GetComunityByUserOutput, GetComunityByUserError>>
    AddCollaborator(input: AddCollaboratorInput): Promise<Result<AddCollaboratorOutput, AddCollaboratorError>>
    CreateComunity(input: CreateComunityInput): Promise<Result<CreateComunityOutput, CreateComunityError>>
    DeleteCollaborators(input: DeleteCollaboratorsInput): Promise<Result<DeleteCollaboratorsOutput, DeleteCollaboratorsError>>
    EditCollaborator(input: EditCollaboratorInput): Promise<Result<EditCollaboratorOutput, EditCollaboratorError>>
    editComunity(input: EditComunityCaseInput): Promise<Result<EditComunityCaseOutput, EditComunityCaseError>>
}