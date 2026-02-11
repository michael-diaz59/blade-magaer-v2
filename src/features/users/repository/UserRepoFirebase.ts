import {
    doc,
    getDoc,
    Firestore,
    setDoc
} from "firebase/firestore";
import type { UserGateway } from "../domain/infraestructure/UserGateway";
import type { GetUserOutput } from "../domain/business/useCases/GetUserCase";
import { fail, ok } from "../../../core/helpers/Result";
import type { User } from "../domain/business/entities/User";
import { FirebaseError } from "firebase/app";
import { firestore } from "../../../store/firebase/firebase";
import type { SetUserInput, SetUserOutput } from "../domain/business/useCases/SetUserCase";


export class UserRepoFirebase implements UserGateway {
    private readonly db: Firestore = firestore

    async setUser(input: SetUserInput): Promise<SetUserOutput> {
        try {
            const user: User = input.user
            const ref = doc(firestore, "users", user.id);
            // setDoc con { merge: false } para sobreescribir campos existentes
            await setDoc(ref, {
                displayName: user.displayName,
                nickName: user.nickName,
            }, { merge: true });
            console.log("ok")

            return { state: ok(null) }
        } catch (error) {
            console.log(error)
            if (error instanceof FirebaseError) {
                switch (error.code) {
                    case "permission-denied":
                    case "unavailable":
                        return { state: fail({ code: "UNKNOWN_ERROR" }) }
                }
            }
            return { state: fail({ code: "UNKNOWN_ERROR" }) }
        }
    }



    async getById(userId: string): Promise<GetUserOutput> {
        try {
            const ref = doc(this.db, "users", userId);
            const snapshot = await getDoc(ref);

            // El usuario NO existe en el sistema
            if (!snapshot.exists()) {
                console.log("user not found in bd")
                return {
                    state: ok(null)
                };
            }

            const data = snapshot.data();

            const user: User = {
                id: snapshot.id,
                displayName: data.displayName,
                nickName: data.nickName,
                comunindades: data.comunindades,
                favoriteComunity: ""
            };

            console.log("user found in bd")
            return {
                state: ok<User>(user)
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
}
