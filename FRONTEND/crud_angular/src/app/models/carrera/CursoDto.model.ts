/** Maps to backend CursoDto. IdCarrera is FK. */
export interface CursoDto {
  id: number;
  idCarrera: number;
  codigo: string;
  nombre: string;
  creditos: number;
  userCreate: number;
  userUpdate?: number | null;
  dateCreated?: string | null;
  dateUpdate?: string | null;
}