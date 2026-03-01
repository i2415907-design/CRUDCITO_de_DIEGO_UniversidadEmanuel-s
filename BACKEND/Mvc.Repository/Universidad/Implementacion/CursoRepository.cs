using DbModel.demoDb;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using Mvc.Repository.Universidad.Contratos;

namespace Mvc.Repository.Universidad.Implementacion
{
    public class CursoRepository : ICursoRepository
    {
        private readonly _demoContext _context;

        public CursoRepository(_demoContext context)
        {
            _context = context;
        }

        public async Task<List<Curso>> GetByCarreraAsync(int idCarrera)
        {
            return await _context.Curso.Where(c => c.IdCarrera == idCarrera).ToListAsync();
        }

        public async Task<Curso?> GetByIdAsync(int id)
        {
            return await _context.Curso.FindAsync(id);
        }

        public async Task<Curso> AddAsync(Curso entity)
        {
            _context.Curso.Add(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task<Curso> UpdateAsync(Curso entity)
        {
            _context.Curso.Update(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task DeleteAsync(int id)
        {
            var e = await _context.Curso.FindAsync(id);
            if (e != null)
            {
                _context.Curso.Remove(e);
                await _context.SaveChangesAsync();
            }
        }
    }
}
