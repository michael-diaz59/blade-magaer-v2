import type { ComunityLite } from "../../../../comunity/domain/business/entities/comunity";

export type User = {
  id: string;
  displayName: string;
  nickName: string;
  favoriteComunity: string

  /**representa las comunidades a las que pertenece, este parametro solo se usa para saber a que comunidad podira pertenecer, pero la validacion final se hace con otra coleccion*/
  comunindades: ComunityLite[]
};


export type Rol =
  | { rol: "ADMIN" }
  | { rol: "COLABORRATOR" }

