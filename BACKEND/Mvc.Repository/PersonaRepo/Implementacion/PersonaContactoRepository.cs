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
    public class PersonaContactoRepository : IPersonaContactoRepository
    {
        private readonly _demoContext _context;

        public PersonaContactoRepository(_demoContext context)
        {
            _context = context;
        }

        public async Task<List<PersonaContacto>> GetByPersonaAsync(int idPersona)
        {
            return await _context.PersonaContacto.Where(p => p.IdPersona == idPersona).ToListAsync();
        }

        public async Task<PersonaContacto?> GetByIdAsync(int id)
        {
            return await _context.PersonaContacto.FindAsync(id);
        }

        public async Task<PersonaContacto> AddAsync(PersonaContacto entity)
        {
            _context.PersonaContacto.Add(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task<PersonaContacto> UpdateAsync(PersonaContacto entity)
        {
            _context.PersonaContacto.Update(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task DeleteAsync(int id)
        {
            var e = await _context.PersonaContacto.FindAsync(id);
            if (e != null)
            {
                _context.PersonaContacto.Remove(e);
                await _context.SaveChangesAsync();
            }
        }
    }
}
