import type { User } from "../business/entities/User";

/** puerto para indicar las acciones en la gestion de estado de user */
export interface UserState {
    setUser(user: User): void;
    clearUser(): void;
}