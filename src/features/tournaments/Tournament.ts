

export type Tournament = {
    id: string;
    name: string;
    leagueId?: string;
    balanceFormatId: string;
    
    date: string
    //clave-valor donde la clave es el id del jugador y el valor es sus datos en la tabla de posiciones
    //Standings: Record<string, StandingRow>;
};