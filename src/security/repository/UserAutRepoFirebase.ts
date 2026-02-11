import {
    signInWithEmailAndPassword,
    signOut,
    type Auth,
} from "firebase/auth";

import { FirebaseError } from "firebase/app";
import { ok, fail, type Result } from "../../core/helpers/Result";
import type { UserAutGateway } from "../domain/infraestructure/UserAutGateway";
import { firebaseAuth } from "../../store/firebase/firebase";
import type { logInError, logInInput, logInOutput } from "../domain/business/useCases/LogInCase";
import type { LogOutError, LogOutInput, LogOutOutput } from "../domain/business/useCases/LogOutCase";

export class UserAutRepoFirebase implements UserAutGateway {

    private auth: Auth=firebaseAuth

 
    // ---------------------------
    // LOGIN
    // ---------------------------
    async logIn(
        input: logInInput
    ): Promise<Result<logInOutput, logInError>> {
        try {
            const { correo, password } = input.userAut;

            await signInWithEmailAndPassword(
                this.auth,
                correo,
                password
            );

            return ok({ code: "succesfull" });

        } catch (error) {
            if (error instanceof FirebaseError) {
                // Credenciales incorrectas
                if (
                    error.code === "auth/wrong-password" ||
                    error.code === "auth/user-not-found" ||
                    error.code === "auth/invalid-credential"
                ) {
                    return ok({ code: "wrong credentials" });
                }

                // Problemas de red
                if (error.code === "auth/network-request-failed") {
                    return fail({ code: "internet error" });
                }
            }

            return fail({ code: "unknow error" });
        }
    }

    // ---------------------------
    // LOGOUT
    // ---------------------------
    async logOut(
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        input: LogOutInput
    ): Promise<Result<LogOutOutput, LogOutError>> {

        try {
            await signOut(this.auth);
            return ok({ code: "succesfull" });

        } catch (error) {
            if (error instanceof FirebaseError) {
                if (error.code === "auth/network-request-failed") {
                    return fail({ code: "internet error" });
                }
            }

            return fail({ code: "unknow error" });
        }
    }
}