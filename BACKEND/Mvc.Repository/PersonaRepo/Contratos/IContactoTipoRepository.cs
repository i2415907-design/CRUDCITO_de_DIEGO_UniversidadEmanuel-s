using DbModel.demoDb;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Mvc.Repository.PersonaRepo.Contratos
{
    public interface IContactoTipoRepository
    {
        Task<List<ContactoTipo>> GetAllAsync();
        Task<ContactoTipo?> GetByIdAsync(int id);
        Task<ContactoTipo> AddAsync(ContactoTipo entity);
        Task<ContactoTipo> UpdateAsync(ContactoTipo entity);
        Task DeleteAsync(int id);
    }
}
