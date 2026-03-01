using DtoModel.Persona;
using Microsoft.AspNetCore.Mvc;
using Mvc.Repository.PersonaRepo.Contratos;

namespace Mvc.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PersonaContactoController : ControllerBase
    {
        private readonly IPersonaContactoRepository _repo;

        public PersonaContactoController(IPersonaContactoRepository repo)
        {
            _repo = repo;
        }

        [HttpGet("by-persona/{idPersona}")]
        public async Task<ActionResult<List<DtoModel.Persona.PersonaContactoDto>>> GetByPersona(int idPersona)
        {
            var list = await _repo.GetByPersonaAsync(idPersona);
            return Ok(list.Select(e => new DtoModel.Persona.PersonaContactoDto
            {
                Id = e.Id,
                IdPersona = e.IdPersona,
                IdContactoTipo = e.IdContactoTipo,
                Valor = e.Valor,
                UserCreate = e.UserCreate,
                UserUpdate = e.UserUpdate,
                DateCreated = e.DateCreated,
                DateUpdate = e.DateUpdate
            }).ToList());
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<DtoModel.Persona.PersonaContactoDto>> GetById(int id)
        {
            var e = await _repo.GetByIdAsync(id);
            if (e == null) return NotFound();
            return Ok(new DtoModel.Persona.PersonaContactoDto
            {
                Id = e.Id,
                IdPersona = e.IdPersona,
                IdContactoTipo = e.IdContactoTipo,
                Valor = e.Valor,
                UserCreate = e.UserCreate,
                UserUpdate = e.UserUpdate,
                DateCreated = e.DateCreated,
                DateUpdate = e.DateUpdate
            });
        }

        [HttpPost]
        public async Task<ActionResult<DtoModel.Persona.PersonaContactoDto>> Create([FromBody] DtoModel.Persona.PersonaContactoDto dto)
        {
            var entity = new DbModel.demoDb.PersonaContacto
            {
                IdPersona = dto.IdPersona,
                IdContactoTipo = dto.IdContactoTipo,
                Valor = dto.Valor ?? string.Empty,
                UserCreate = dto.UserCreate,
                UserUpdate = dto.UserUpdate,
                DateCreated = dto.DateCreated,
                DateUpdate = dto.DateUpdate
            };

            var res = await _repo.AddAsync(entity);
            dto.Id = res.Id;
            return CreatedAtAction(nameof(GetById), new { id = res.Id }, dto);
        }

        [HttpPut]
        public async Task<ActionResult<DtoModel.Persona.PersonaContactoDto>> Update([FromBody] DtoModel.Persona.PersonaContactoDto dto)
        {
            var entity = new DbModel.demoDb.PersonaContacto
            {
                Id = dto.Id,
                IdPersona = dto.IdPersona,
                IdContactoTipo = dto.IdContactoTipo,
                Valor = dto.Valor ?? string.Empty,
                UserCreate = dto.UserCreate,
                UserUpdate = dto.UserUpdate,
                DateCreated = dto.DateCreated,
                DateUpdate = dto.DateUpdate
            };

            var res = await _repo.UpdateAsync(entity);
            return Ok(dto);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _repo.DeleteAsync(id);
            return NoContent();
        }
    }
}
