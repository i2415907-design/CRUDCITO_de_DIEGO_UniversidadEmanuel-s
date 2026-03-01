using DbModel.demoDb;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Mvc.Repository.Universidad.Contratos
{
    public interface ICursoRepository
    {
        Task<List<Curso>> GetByCarreraAsync(int idCarrera);
        Task<Curso?> GetByIdAsync(int id);
        Task<Curso> AddAsync(Curso entity);
        Task<Curso> UpdateAsync(Curso entity);
        Task DeleteAsync(int id);
    }
}
