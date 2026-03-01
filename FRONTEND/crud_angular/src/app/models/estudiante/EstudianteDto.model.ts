/** Maps to backend EstudianteDto. IdPersona and IdCarrera are FKs. */
export interface EstudianteDto {
  id: number;
  idPersona: number;
  idCarrera: number;
  matricula?: string | null;
  userCreate: number;
  userUpdate?: number | null;
  dateCreated?: string | null;
  dateUpdate?: string | null;
}