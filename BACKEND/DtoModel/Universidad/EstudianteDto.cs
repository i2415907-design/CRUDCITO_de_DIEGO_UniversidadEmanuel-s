using System;

namespace DtoModel.Universidad
{
    public class EstudianteDto
    {
        public int Id { get; set; }
        public int IdPersona { get; set; }
        public int IdCarrera { get; set; }
        public string? Matricula { get; set; }
        public int UserCreate { get; set; }
        public int? UserUpdate { get; set; }
        public DateTime? DateCreated { get; set; }
        public DateTime? DateUpdate { get; set; }
    }
}
