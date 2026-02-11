import type { Rol } from "../../../../users/domain/business/entities/User";

/**¨clase que representa las comunidades, sus miembros se detallan en una coleccion aparte dentro de su coleccion padre */
export type Comunity = {
    id: string;
    name: string;
    ubication: Ubication;
    /**contiene el id a la coleccion que contiene un participante */
    participants: string;
};


/**esta coleccion solo existe para permitir refrescar las comunidades de un usuario sin que los admins de las comunidades manipulen la coleccion de usuario */
export type ComunityMenbers = {
    id: string;
    /**el id de la comunidad y el nombre de la comunidad*/
    comunities: ComunityLite[];
};

/**representa a una comunidad en la coleccion intermedia entre user y comunity */
export type ComunityLite = {
    id: string;
    name: string;
}

/**el id de members es igual al id del usuario que representa */
export type Member = {
    name: string;
    id: string;
    rol: Rol;
}

/**representa a los usuarios que no tienen cuenta en el sistema y son registrados en una comunidad */
export type ProtoParticipant = {
    idList: string
    index: number
}

export type Ubication = {
    countrie: string
    departament: string
    city: string
}