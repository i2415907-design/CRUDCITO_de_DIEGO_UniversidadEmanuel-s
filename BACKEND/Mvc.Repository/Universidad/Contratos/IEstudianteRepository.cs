using DbModel.demoDb;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Mvc.Repository.Universidad.Contratos
{
    public interface IEstudianteRepository
    {
        Task<List<Estudiante>> GetByPersonaAsync(int idPersona);
        Task<Estudiante?> GetByIdAsync(int id);
        Task<Estudiante> AddAsync(Estudiante entity);
        Task<Estudiante> UpdateAsync(Estudiante entity);
        Task DeleteAsync(int id);
    }
}
