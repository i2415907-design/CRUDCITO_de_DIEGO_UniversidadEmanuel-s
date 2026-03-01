using DbModel.demoDb;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using Mvc.Repository.Universidad.Contratos;

namespace Mvc.Repository.Universidad.Implementacion
{
    public class EstudianteRepository : IEstudianteRepository
    {
        private readonly _demoContext _context;

        public EstudianteRepository(_demoContext context)
        {
            _context = context;
        }

        public async Task<List<Estudiante>> GetByPersonaAsync(int idPersona)
        {
            return await _context.Estudiante.Where(e => e.IdPersona == idPersona).ToListAsync();
        }

        public async Task<Estudiante?> GetByIdAsync(int id)
        {
            return await _context.Estudiante.FindAsync(id);
        }

        public async Task<Estudiante> AddAsync(Estudiante entity)
        {
            _context.Estudiante.Add(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task<Estudiante> UpdateAsync(Estudiante entity)
        {
            _context.Estudiante.Update(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task DeleteAsync(int id)
        {
            var e = await _context.Estudiante.FindAsync(id);
            if (e != null)
            {
                _context.Estudiante.Remove(e);
                await _context.SaveChangesAsync();
            }
        }
    }
}
