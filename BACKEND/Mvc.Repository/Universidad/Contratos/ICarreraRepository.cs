using DbModel.demoDb;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Mvc.Repository.Universidad.Contratos
{
    public interface ICarreraRepository
    {
        Task<List<Carrera>> GetAllAsync();
        Task<Carrera?> GetByIdAsync(int id);
        Task<Carrera> AddAsync(Carrera entity);
        Task<Carrera> UpdateAsync(Carrera entity);
        Task DeleteAsync(int id);
    }
}
