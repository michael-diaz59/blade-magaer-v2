export type RoutNav = {
    label: string;
    path: string;
};

/**inicio*/
const pathHome = "/"

/**logIn*/
const pathLogIn = "/logIn"

/**configuracion*/
const pathConfiguration = "/configuration"

/**pantalla de usuario*/
const pathUser = pathConfiguration + "/user"

/**pantalla de configuracion de comunidad*/
const pathComunity = pathConfiguration + "/comunity"

//no se guardan datos de los participantes de comunidades que no tengan usuarios
/**pantalla de participantes de una comunidad*/
const pathComunityParticipants = pathComunity + "/participants"

/** pantalla de estadisticas globales (rankings)*/
const statistics = "/statistics"

/**pantalla torneo*/
const pathTournaments = "/tournaments"

/**pantalla de un torneo en concreto, se le debe indexar al final el id del torneo*/
const pathTournament = pathTournaments

/**pantalla ligas*/
const pathLeagues = "/leagues"

/**pantalla de una liga en concreto, se le debe indexar al final el id de la liga */
const pathLeague = pathLeagues

/**pantalla encuentros*/
export const pathMatchs = "/matchs"

/**pantalla de un encuentro en concreto, se le debe indexar al final el id del encuentro */
export const pathMatch = pathMatchs

/** rutas de la web, solo se pueden usar estas rutas para configurar navegacion */
export const ScreenPaths = {
    home: pathHome,
    logIn: {
        home: pathLogIn,
    },
    Configuration: {
        home: pathConfiguration,
        user: pathUser,
        comunity: {
            home: pathComunity,
            participants: pathComunityParticipants
        }
    },
    statistics: {
        home: statistics,
    },
    tournament: {
        home: pathTournaments,
        tournament: pathTournament
    },
    league: {
        home: pathLeagues,
        league: pathLeague
    },

} as const;

export const baseAppBar: RoutNav[] = [
    { label: "ligas", path: ScreenPaths.league.home },
    { label: "torneos", path: ScreenPaths.tournament.home },
    { label: "estadisticas", path: ScreenPaths.statistics.home },
    { label: "configuracion", path: ScreenPaths.Configuration.home },
];

/**tipado de las rutas*/
export type AppRoutePath =
    | typeof ScreenPaths.league.home
    | typeof ScreenPaths.tournament.home
    | typeof ScreenPaths.statistics.home
    | typeof ScreenPaths.Configuration.home


export const nameRoutesMap = new Map<AppRoutePath, string>([
    [ScreenPaths.league.home, "ligas"],
    [ScreenPaths.tournament.home, "torneos"],
    [ScreenPaths.statistics.home, "estadisticas"],
    [ScreenPaths.Configuration.home, "configuracion"],
])