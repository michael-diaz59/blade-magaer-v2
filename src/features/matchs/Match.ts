export type Match= {
    id: string;
    tournamentId?: string;
    leagueId?: string;
    round?: number;
    saved:boolean;
    phase?: "groups" | "playoffs";
    participant1Id: string;
    participant2Id: string;
    participant1Score: number;
    participant2Score: number;
   
}