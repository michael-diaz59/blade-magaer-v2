//value object para representar una fila en la tabla de posiciones de un torneo

// La estructura en RTDB sería: /standings/{tournamentId}/{participantId}
export type TournamentLiveStandings = Record<string, StandingRow>;

//Puedes usar limit(20) y orderBy("position"). Firestore te cobrará exactamente 20 lecturas.
export type StandingRow = {
  // El ID del documento será el participantId para búsqueda instantánea
  participantId: string;   // ID del usuario o equipo
  participantNickName: string;

  // Datos de ordenamiento (Indexados por Firestore)
  position: number;    // 1, 2, 3..
  
  // Estadísticas de Partidos
  played: number;          // PJ (Partidos Jugados)
  wins: number;            // PG (Partidos Ganados)
  draws: number;           // PE (Partidos Empatados)
  
  // Estadísticas de Puntos/Goles
  pointsFor: number;       // GF (Goles/Puntos a Favor)
  pointsAgainst: number;   // GC (Goles/Puntos en Contra)

};


//el objetivo de esta clase es ser usada para encapsular paginas de estadisticas de un torneo
export type FSStandingRow={
  position:number
  rows:StandingRow[]
}
