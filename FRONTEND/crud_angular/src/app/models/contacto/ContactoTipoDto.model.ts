/** Maps to backend ContactoTipoDto. */
export interface ContactoTipoDto {
  id: number;
  codigo: string;
  descripcion: string;
  userCreate: number;
  userUpdate?: number | null;
  dateCreated?: string | null;
  dateUpdate?: string | null;
}