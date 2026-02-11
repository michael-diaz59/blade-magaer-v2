import type { GetUserOutput } from "../business/useCases/GetUserCase";
import type { SetUserInput, SetUserOutput } from "../business/useCases/SetUserCase";

export interface UserGateway {
    getById(userId: string):Promise<GetUserOutput>;
    setUser(input: SetUserInput):Promise<SetUserOutput> 
}