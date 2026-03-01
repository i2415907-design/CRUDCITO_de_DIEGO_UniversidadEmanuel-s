/** Maps to backend PersonaContactoDto. IdPersona and IdContactoTipo are FKs. */
export interface PersonaContactoDto {
  id: number;
  idPersona: number;
  idContactoTipo: number;
  valor?: string | null;
  userCreate: number;
  userUpdate?: number | null;
  dateCreated?: string | null;
  dateUpdate?: string | null;
}