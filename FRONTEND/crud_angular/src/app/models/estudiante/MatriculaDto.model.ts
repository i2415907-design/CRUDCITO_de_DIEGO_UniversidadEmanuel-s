/** Maps to backend MatriculaDto. Nota is nullable in DB. */
export interface MatriculaDto {
  id: number;
  idEstudiante: number;
  idCurso: number;
  nota?: number | null;
  userCreate: number;
  userUpdate?: number | null;
  dateCreated?: string | null;
  dateUpdate?: string | null;
}