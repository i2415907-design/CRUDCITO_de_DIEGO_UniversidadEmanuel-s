/** Maps to backend PersonaDto. IdTipoDocumento is required (FK to persona_tipo_documento). */
export interface PersonaDto {
  id: number;
  idTipoDocumento: number;
  nombres?: string | null;
  apellidoPaterno?: string | null;
  apellidoMaterno?: string | null;
  direccion?: string | null;
  telefono?: string | null;
  userCreate: number;
  userUpdate?: number | null;
  dateCreated?: string | null;
  dateUpdate?: string | null;
}