using DbModel.demoDb;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Mvc.Repository.PersonaRepo.Contratos
{
    public interface IPersonaContactoRepository
    {
        Task<List<PersonaContacto>> GetByPersonaAsync(int idPersona);
        Task<PersonaContacto?> GetByIdAsync(int id);
        Task<PersonaContacto> AddAsync(PersonaContacto entity);
        Task<PersonaContacto> UpdateAsync(PersonaContacto entity);
        Task DeleteAsync(int id);
    }
}
