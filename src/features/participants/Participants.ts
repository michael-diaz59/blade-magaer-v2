export type Participant = {

    id: string;
    name: string;

    /**representa el id de la liga relacionada junto a las victorias logradas y el numero total de juegos*/
    leaguesRate: Record<
        string,winsLoses
    >;

    /**representa el id del formato de balance relacionado junto a las victorias logradas y el numero total de juegos*/
    tournamentsRate: Record<
        string, winsLoses
    >;

    /**representa las victorias totales acumuladas en todas las ligas y el numero total de juegos hechos en todas las ligas*/
    totalleaguesRate: Record<number, number>;

    /**representa las victorias totales acumuladas  y el numero total de juegos */
    totalRate: Record<number, number>;


};

/**representa victorias y total de batallas jugadas, util para calcular winrates*/
export type winsLoses = {
    totalWins: number;
    totalGames: number;
}