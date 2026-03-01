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
    public class CarreraRepository : ICarreraRepository
    {
        private readonly _demoContext _context;

        public CarreraRepository(_demoContext context)
        {
            _context = context;
        }

        public async Task<List<Carrera>> GetAllAsync()
        {
            return await _context.Carrera.ToListAsync();
        }

        public async Task<Carrera?> GetByIdAsync(int id)
        {
            return await _context.Carrera.FindAsync(id);
        }

        public async Task<Carrera> AddAsync(Carrera entity)
        {
            _context.Carrera.Add(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task<Carrera> UpdateAsync(Carrera entity)
        {
            _context.Carrera.Update(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task DeleteAsync(int id)
        {
            var e = await _context.Carrera.FindAsync(id);
            if (e != null)
            {
                _context.Carrera.Remove(e);
                await _context.SaveChangesAsync();
            }
        }
    }
}
