using DbModel.demoDb;
using DtoModel.Universidad;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Mvc.Repository.Universidad.Mapping
{
    public static class CursoMapping
    {
        public static CursoDto ToDto(this Curso e)
        {
            return new CursoDto
            {
                Id = e.Id,
                IdCarrera = e.IdCarrera,
                Codigo = e.Codigo,
                Nombre = e.Nombre,
                Creditos = e.Creditos,
                UserCreate = e.UserCreate,
                UserUpdate = e.UserUpdate,
                DateCreated = e.DateCreated,
                DateUpdate = e.DateUpdate
            };
        }

        public static Curso ToEntity(this CursoDto d)
        {
            return new Curso
            {
                Id = d.Id,
                IdCarrera = d.IdCarrera,
                Codigo = d.Codigo ?? string.Empty,
                Nombre = d.Nombre ?? string.Empty,
                Creditos = d.Creditos,
                UserCreate = d.UserCreate,
                UserUpdate = d.UserUpdate,
                DateCreated = d.DateCreated,
                DateUpdate = d.DateUpdate
            };
        }

        public static List<CursoDto> ToDtoList(this List<Curso> list)
        {
            return list.Select(p => p.ToDto()).ToList();
        }

        public static List<Curso> ToEntityList(this List<CursoDto> list)
        {
            return list.Select(p => p.ToEntity()).ToList();
        }
    }
}
