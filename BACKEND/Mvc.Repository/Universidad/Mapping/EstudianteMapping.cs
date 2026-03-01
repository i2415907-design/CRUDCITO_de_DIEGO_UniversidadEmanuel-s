using DbModel.demoDb;
using DtoModel.Universidad;
using System.Collections.Generic;
using System.Linq;

namespace Mvc.Repository.Universidad.Mapping
{
    public static class EstudianteMapping
    {
        public static EstudianteDto ToDto(this Estudiante e)
        {
            return new EstudianteDto
            {
                Id = e.Id,
                IdPersona = e.IdPersona,
                IdCarrera = e.IdCarrera,
                Matricula = e.Matricula,
                UserCreate = e.UserCreate,
                UserUpdate = e.UserUpdate,
                DateCreated = e.DateCreated,
                DateUpdate = e.DateUpdate
            };
        }

        public static Estudiante ToEntity(this EstudianteDto d)
        {
            return new Estudiante
            {
                Id = d.Id,
                IdPersona = d.IdPersona,
                IdCarrera = d.IdCarrera,
                Matricula = d.Matricula ?? string.Empty,
                UserCreate = d.UserCreate,
                UserUpdate = d.UserUpdate,
                DateCreated = d.DateCreated,
                DateUpdate = d.DateUpdate
            };
        }

        public static List<EstudianteDto> ToDtoList(this List<Estudiante> list)
        {
            return list.Select(p => p.ToDto()).ToList();
        }

        public static List<Estudiante> ToEntityList(this List<EstudianteDto> list)
        {
            return list.Select(p => p.ToEntity()).ToList();
        }
    }
}
