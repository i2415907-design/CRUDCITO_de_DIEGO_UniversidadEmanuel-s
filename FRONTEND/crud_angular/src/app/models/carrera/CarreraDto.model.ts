/** Maps to backend CarreraDto. */
export interface CarreraDto {
  id: number;
  codigo: string;
  nombre: string;
  descripcion?: string | null;
  userCreate: number;
  userUpdate?: number | null;
  dateCreated?: string | null;
  dateUpdate?: string | null;
}