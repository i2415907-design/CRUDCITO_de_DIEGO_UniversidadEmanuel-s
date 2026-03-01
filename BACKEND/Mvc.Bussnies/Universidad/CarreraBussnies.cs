using DtoModel.Universidad;
using Mvc.Repository.Universidad.Contratos;
using Mvc.Repository.Universidad.Mapping;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Mvc.Bussnies.Universidad
{
    public class CarreraBussnies
    {
        private readonly ICarreraRepository _repo;

        public CarreraBussnies(ICarreraRepository repo)
        {
            _repo = repo;
        }

        public async Task<List<CarreraDto>> GetAll()
        {
            var list = await _repo.GetAllAsync();
            return list.Select(c => c.ToDto()).ToList();
        }

        public async Task<CarreraDto?> GetById(int id)
        {
            var e = await _repo.GetByIdAsync(id);
            if (e == null) return null;
            return e.ToDto();
        }

        public async Task<CarreraDto> Create(CarreraDto dto)
        {
            var entity = dto.ToEntity();
            var res = await _repo.AddAsync(entity);
            return res.ToDto();
        }

        public async Task<CarreraDto> Update(CarreraDto dto)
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
