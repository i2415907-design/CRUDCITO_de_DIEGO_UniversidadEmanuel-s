using DtoModel.Universidad;
using Mvc.Repository.Universidad.Contratos;
using Mvc.Repository.Universidad.Mapping;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Mvc.Bussnies.Universidad
{
    public class CursoBussnies
    {
        private readonly ICursoRepository _repo;

        public CursoBussnies(ICursoRepository repo)
        {
            _repo = repo;
        }

        public async Task<List<CursoDto>> GetByCarrera(int idCarrera)
        {
            var list = await _repo.GetByCarreraAsync(idCarrera);
            return list.Select(c => c.ToDto()).ToList();
        }

        public async Task<CursoDto?> GetById(int id)
        {
            var e = await _repo.GetByIdAsync(id);
            if (e == null) return null;
            return e.ToDto();
        }

        public async Task<CursoDto> Create(CursoDto dto)
        {
            var entity = dto.ToEntity();
            var res = await _repo.AddAsync(entity);
            return res.ToDto();
        }

        public async Task<CursoDto> Update(CursoDto dto)
        {
            var entity = dto.ToEntity();
            var res = await _repo.UpdateAsync(entity);
            return res.ToDto();
        }

        public async Task Delete(int id)
        {
            await _repo.DeleteAsync(id);
        }
    }
}
