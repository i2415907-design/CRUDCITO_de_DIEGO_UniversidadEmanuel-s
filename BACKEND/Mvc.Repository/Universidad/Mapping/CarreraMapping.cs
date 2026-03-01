using DbModel.demoDb;
using DtoModel.Universidad;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Mvc.Repository.Universidad.Mapping
{
    public static class CarreraMapping
    {
        public static CarreraDto ToDto(this Carrera e)
        {
            return new CarreraDto
            {
                Id = e.Id,
                Codigo = e.Codigo,
                Nombre = e.Nombre,
                Descripcion = e.Descripcion,
                UserCreate = e.UserCreate,
                UserUpdate = e.UserUpdate,
                DateCreated = e.DateCreated,
                DateUpdate = e.DateUpdate
            };
        }

        public static Carrera ToEntity(this CarreraDto d)
        {
            return new Carrera
            {
                Id = d.Id,
                Codigo = d.Codigo ?? string.Empty,
                Nombre = d.Nombre ?? string.Empty,
                Descripcion = d.Descripcion,
                UserCreate = d.UserCreate,
                UserUpdate = d.UserUpdate,
                DateCreated = d.DateCreated,
                DateUpdate = d.DateUpdate
            };
        }

        public static List<CarreraDto> ToDtoList(this List<Carrera> list)
        {
            return list.Select(p => p.ToDto()).ToList();
        }

        public static List<Carrera> ToEntityList(this List<CarreraDto> list)
        {
            return list.Select(p => p.ToEntity()).ToList();
        }
    }
}
