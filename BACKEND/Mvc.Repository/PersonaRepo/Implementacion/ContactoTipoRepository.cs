using DbModel.demoDb;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using Mvc.Repository.PersonaRepo.Contratos;

namespace Mvc.Repository.PersonaRepo.Implementacion
{
    public class ContactoTipoRepository : IContactoTipoRepository
    {
        private readonly _demoContext _context;

        public ContactoTipoRepository(_demoContext context)
        {
            _context = context;
        }

        public async Task<List<ContactoTipo>> GetAllAsync()
        {
            return await _context.ContactoTipo.ToListAsync();
        }

        public async Task<ContactoTipo?> GetByIdAsync(int id)
        {
            return await _context.ContactoTipo.FindAsync(id);
        }

        public async Task<ContactoTipo> AddAsync(ContactoTipo entity)
        {
            _context.ContactoTipo.Add(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task<ContactoTipo> UpdateAsync(ContactoTipo entity)
        {
            _context.ContactoTipo.Update(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task DeleteAsync(int id)
        {
            var e = await _context.ContactoTipo.FindAsync(id);
            if (e != null)
            {
                _context.ContactoTipo.Remove(e);
                await _context.SaveChangesAsync();
            }
        }
    }
}
