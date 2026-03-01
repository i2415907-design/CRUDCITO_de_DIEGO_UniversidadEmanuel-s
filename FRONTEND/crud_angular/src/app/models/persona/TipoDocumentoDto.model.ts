/** Maps to backend PersonaTipoDocumento. No API exposed; use fallback for UI. */
export interface TipoDocumentoDto {
  id: number;
  codigo: string;
  descripcion: string;
  userCreate?: number;
  userUpdate?: number | null;
  dateCreated?: string | null;
  dateUpdate?: string | null;
}