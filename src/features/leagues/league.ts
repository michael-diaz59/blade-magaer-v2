
import type { Ubication } from "../comunity/domain/business/entities/comunity";
import type { StandingRow } from "../table/StandingRow";


export type League ={
    id: string;
    name: string;
    ubication:Ubication
    date: string
    //clave-valor donde la clave es el id del jugador y el valor es sus datos en la tabla de posiciones
    //standings: Record<string, StandingRow>;

};

export type Standings = {
    eventId: string; // La llave foránea del torneo o liga
    rows: Record<string, StandingRow>; // id participante, StandingRow
};