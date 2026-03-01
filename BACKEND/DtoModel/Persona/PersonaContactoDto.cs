using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DtoModel.Persona
{
    public class PersonaContactoDto
    {
        public int Id { get; set; }
        public int IdPersona { get; set; }
        public int IdContactoTipo { get; set; }
        public string? Valor { get; set; }
        public int UserCreate { get; set; }
        public int? UserUpdate { get; set; }
        public DateTime? DateCreated { get; set; }
        public DateTime? DateUpdate { get; set; }
    }
}
