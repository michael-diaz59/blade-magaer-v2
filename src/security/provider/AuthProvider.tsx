import { useEffect, useMemo } from "react";
import UserOrchestrator from "../../features/users/domain/infraestructure/UserOrchestrator";
import { useAppDispatch } from "../../core/state/CoreRedux";
import { FirebaseAuthEvent } from "../events/FirebaseAuthEvent";
import { ListenAuthChangesUseCase } from "../domain/business/useCases/ListenAuthCase";
import { UserStateProxy } from "../../features/users/state/UserStateProxy";
import { UserAutStateProxy } from "../events/UserAutStateProxy";

/** proxy del adaptador para los cambios en el sistema de autenticacion, usado para separar la logica de la parte visual */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const userOrchestrator = useMemo(
    () => new UserOrchestrator (),
    []
  )
  const authEvents = useMemo(
    () => new FirebaseAuthEvent(),
    []
  )
   const authState = useMemo(
    () => new UserAutStateProxy(dispatch),
    [dispatch]
  )

    const userState = useMemo(
    () => new UserStateProxy(dispatch),
    [dispatch]
  )

    const listenAuthChanges = useMemo(
    () => new ListenAuthChangesUseCase(authEvents,userState, userOrchestrator,authState),
    [authEvents, userOrchestrator,userState,authState]
  )

  useEffect(() => {
    const unsubscribe = listenAuthChanges.start()
    return unsubscribe
  }, [listenAuthChanges])

  return <>{children}</>;
}
