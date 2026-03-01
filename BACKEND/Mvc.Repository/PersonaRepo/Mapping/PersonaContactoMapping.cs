using DbModel.demoDb;
using DtoModel.Persona;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Mvc.Repository.PersonaRepo.Mapping
{
    public static class PersonaContactoMapping
    {
        public static PersonaContactoDto ToDto(this PersonaContacto e)
        {
            return new PersonaContactoDto
            {
                Id = e.Id,
                IdPersona = e.IdPersona,
                IdContactoTipo = e.IdContactoTipo,
                Valor = e.Valor,
                UserCreate = e.UserCreate,
                UserUpdate = e.UserUpdate,
                DateCreated = e.DateCreated,
                DateUpdate = e.DateUpdate
            };
        }

        public static PersonaContacto ToEntity(this PersonaContactoDto d)
        {
            return new PersonaContacto
            {
                Id = d.Id,
                IdPersona = d.IdPersona,
                IdContactoTipo = d.IdContactoTipo,
                Valor = d.Valor,
                UserCreate = d.UserCreate,
                UserUpdate = d.UserUpdate,
                DateCreated = d.DateCreated,
                DateUpdate = d.DateUpdate
            };
        }

        public static List<PersonaContactoDto> ToDtoList(this List<PersonaContacto> list)
        {
            return list.Select(p => p.ToDto()).ToList();
        }

        public static List<PersonaContacto> ToEntityList(this List<PersonaContactoDto> list)
        {
            return list.Select(p => p.ToEntity()).ToList();
        }
    }
}
