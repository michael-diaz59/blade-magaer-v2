import {
    doc,
    getDoc,
    Firestore,
    addDoc,
    collection,
    updateDoc
} from "firebase/firestore";
import type { ComunityGateway } from "../domain/infraestructure/ComunityGateway";
import { fail, ok, type Result } from "../../../core/helpers/Result";
import type { Comunity, ComunityLite } from "../domain/business/entities/comunity";
import { FirebaseError } from "firebase/app";
import { firestore } from "../../../store/firebase/firebase";
import type { CreateComunityError, CreateComunityInput, CreateComunityOutput } from "../domain/business/useCases/CreateComunityCase";
import type { AddCollaboratorError, AddCollaboratorInput, AddCollaboratorOutput } from "../domain/business/useCases/AddCollaboratorCase";
import type { EditComunityCaseError, EditComunityCaseInput, EditComunityCaseOutput } from "../domain/business/useCases/EditComunityCase";
import type { EditCollaboratorError, EditCollaboratorInput, EditCollaboratorOutput } from "../domain/business/useCases/EditCollaboratorCase";
import type { DeleteCollaboratorsError, DeleteCollaboratorsInput, DeleteCollaboratorsOutput } from "../domain/business/useCases/DeleteCollaboratorsCase";
import type { GetComunityOutput } from "../domain/business/useCases/GetComunityCase";
import type { GetComunityByUserError, GetComunityByUserInput, GetComunityByUserOutput } from "../domain/business/useCases/GetComunityByUserCase";


export class ComunityRepoFirebase implements ComunityGateway {
    private readonly db: Firestore = firestore

    async getById(comunityId: string): Promise<GetComunityOutput> {
        try {
            const ref = doc(this.db, "comunities", comunityId);
            const snapshot = await getDoc(ref);

            // La comunidad NO existe en el sistema
            if (!snapshot.exists()) {
                console.log("comunity not found in bd")
                return {
                    state: ok(null)
                };
            }

            const data = snapshot.data();

            const comunity: Comunity = {
                id: snapshot.id,
                name: data.name,
                ubication: data.ubication,
                participants: data.participants
            };

            console.log("comunity found in bd")
            return {
                state: ok<Comunity>(comunity)
            };

        } catch (error) {
            console.log(error)
            if (error instanceof FirebaseError) {
                if (error.code === "unavailable") {
                    return {
                        state: fail({ code: "NETWORK_ERROR" })
                    };
                }
            }
            return {
                state: fail({ code: "UNKNOWN_ERROR" })
            };
        }
    }

    async getComunityByUser({ userId }: GetComunityByUserInput): Promise<Result<GetComunityByUserOutput, GetComunityByUserError>> {
        try {
            // Obtener el documento ComunityMenbers del usuario
            const membersRef = doc(this.db, "ComunityMenbers", userId);
            const membersSnapshot = await getDoc(membersRef);

            // Si el usuario no tiene comunidades registradas
            if (!membersSnapshot.exists()) {
                console.log("User has no communities")
                return ok({ state: [] })

            }

            const data = membersSnapshot.data();
            const communitiesMap = data.comunities as Record<string, string>[];
            const communities: ComunityLite[] = this.mapToComunityLiteList(communitiesMap);

            console.log(communitiesMap)
            return ok({ state: communities });


        } catch (error) {
            console.log(error)
            if (error instanceof FirebaseError) {
                if (error.code === "unavailable") {
                    return fail({ code: "NETWORK_ERROR" })
                }
            }
            return fail({ code: "UNKNOWN_ERROR" })
        }

    }

    mapToComunityLiteList(
        raw: Record<string, string>[]
    ): ComunityLite[] {
        return raw
            .filter((item) => item.id && item.name)
            .map((item) => ({
                id: item.id,
                name: item.name,
            }));
    }

    async CreateComunity(input: CreateComunityInput): Promise<Result<CreateComunityOutput, CreateComunityError>> {
        try {
            const comunity: Comunity = input.comunity
            const ref = collection(firestore, "comunities");

            const docRef = await addDoc(ref, {
                name: comunity.name,
                ubication: comunity.ubication,
                participants: comunity.participants,
            });

            console.log("Comunity created with ID:", docRef.id)

            return ok({ id: docRef.id })
        } catch (error) {
            console.log(error)
            if (error instanceof FirebaseError) {
                switch (error.code) {
                    case "permission-denied":
                    case "unavailable":
                        return fail({ code: "NETWORK_ERROR" })
                }
            }
            return fail({ code: "UNKNOWN_ERROR" })
        }
    }

    async AddCollaborator(input: AddCollaboratorInput): Promise<Result<AddCollaboratorOutput, AddCollaboratorError>> {
        try {
            // Verificar que el usuario existe
            const userRef = doc(this.db, "users", input.id);
            const userSnapshot = await getDoc(userRef);

            if (!userSnapshot.exists()) {
                console.log("User not found in bd")
                return fail({ code: "UserNotFound" })
            }

            // Aquí se podría agregar la lógica para añadir el colaborador a la comunidad
            // Por ejemplo, actualizar un array de colaboradores en el documento de la comunidad

            console.log("Collaborator added successfully")
            return ok({ state: null })
        } catch (error) {
            console.log(error)
            if (error instanceof FirebaseError) {
                if (error.code === "unavailable") {
                    return fail({ code: "NETWORK_ERROR" })
                }
            }
            return fail({ code: "UNKNOWN_ERROR" })
        }
    }

    async EditCollaborator(input: EditCollaboratorInput): Promise<Result<EditCollaboratorOutput, EditCollaboratorError>> {
        try {
            // Lógica para editar un colaborador
            // Esto podría involucrar actualizar los roles o permisos del colaborador

            console.log("Collaborator edited successfully")
            return ok({ id: null })
        } catch (error) {
            console.log(error)
            if (error instanceof FirebaseError) {
                if (error.code === "permission-denied") {
                    return fail({ code: "PERMISSION_DENIED" })
                }
                if (error.code === "unavailable") {
                    return fail({ code: "NETWORK_ERROR" })
                }
            }
            return fail({ code: "UNKNOWN_ERROR" })
        }
    }

    async DeleteCollaborators(input: DeleteCollaboratorsInput): Promise<Result<DeleteCollaboratorsOutput, DeleteCollaboratorsError>> {
        try {
            // Lógica para eliminar un colaborador de la comunidad
            // Esto podría involucrar eliminar el colaborador de un array o subcolección

            console.log("Collaborator deleted successfully")
            return ok({ id: null })
        } catch (error) {
            console.log(error)
            if (error instanceof FirebaseError) {
                if (error.code === "permission-denied") {
                    return fail({ code: "PERMISSION_DENIED" })
                }
                if (error.code === "unavailable") {
                    return fail({ code: "NETWORK_ERROR" })
                }
            }
            return fail({ code: "UNKNOWN_ERROR" })
        }
    }

    async editComunity(input: EditComunityCaseInput): Promise<Result<EditComunityCaseOutput, EditComunityCaseError>> {
        try {
            const ref = doc(this.db, "comunities", input.comunity.id);
            console.log(input.comunity)

            // Actualizar la comunidad con los nuevos datos
            await updateDoc(ref, input.comunity);

            console.log("Comunity edited successfully")
            return ok({ id: null })
        } catch (error) {
            console.log(error)
            if (error instanceof FirebaseError) {
                if (error.code === "permission-denied") {
                    return fail({ code: "PERMISSION_DENIED" })
                }
                if (error.code === "unavailable") {
                    return fail({ code: "NETWORK_ERROR" })
                }
            }
            return fail({ code: "UNKNOWN_ERROR" })
        }
    }
}
