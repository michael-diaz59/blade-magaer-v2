import { onAuthStateChanged } from "firebase/auth";
import { firebaseAuth } from "../../store/firebase/firebase";
import type { UserAut } from "../domain/business/entities/UserAut";
import type { AuthSystemState, Unsubscribe } from "./AuthEventsPort";


/** adaptador de firebase para los eventos de estado de autenticacion */
export class FirebaseAuthEvent implements AuthSystemState {

  onAuthStateChanged(callback: (user: UserAut | null) => void): Unsubscribe {
    
    const unsubscribe = onAuthStateChanged(firebaseAuth, firebaseUser => {
      if (!firebaseUser) {
        callback(null)
        return
      }

      const user: UserAut = {
        uid: firebaseUser.uid ?? "",
        correo: firebaseUser.email ?? "",
        password:""
      }

      callback(user)
    })

    return unsubscribe
  }
}