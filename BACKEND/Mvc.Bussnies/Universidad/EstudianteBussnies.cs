using DtoModel.Universidad;
using Mvc.Repository.Universidad.Contratos;
using Mvc.Repository.Universidad.Mapping;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Mvc.Bussnies.Universidad
{
    public class EstudianteBussnies
    {
        private readonly IEstudianteRepository _repo;

        public EstudianteBussnies(IEstudianteRepository repo)
        {
            _repo = repo;
        }

        public async Task<List<EstudianteDto>> GetByPersona(int idPersona)
        {
            var list = await _repo.GetByPersonaAsync(idPersona);
            return list.Select(e => e.ToDto()).ToList();
        }

        public async Task<EstudianteDto?> GetById(int id)
        {
            var e = await _repo.GetByIdAsync(id);
            if (e == null) return null;
            return e.ToDto();
        }

        public async Task<EstudianteDto> Create(EstudianteDto dto)
        {
            var entity = dto.ToEntity();
            var res = await _repo.AddAsync(entity);
            return res.ToDto();
        }

        public async Task<EstudianteDto> Update(EstudianteDto dto)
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
