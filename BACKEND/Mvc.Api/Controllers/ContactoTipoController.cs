using DtoModel.Persona;
using Microsoft.AspNetCore.Mvc;
using Mvc.Repository.PersonaRepo.Contratos;

namespace Mvc.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactoTipoController : ControllerBase
    {
        private readonly IContactoTipoRepository _repo;

        public ContactoTipoController(IContactoTipoRepository repo)
        {
            _repo = repo;
        }

        [HttpGet]
        public async Task<ActionResult<List<DtoModel.Persona.ContactoTipoDto>>> GetAll()
        {
            var list = await _repo.GetAllAsync();
            return Ok(list.Select(c => new DtoModel.Persona.ContactoTipoDto
            {
                Id = c.Id,
                Codigo = c.Codigo,
                Descripcion = c.Descripcion,
                UserCreate = c.UserCreate,
                UserUpdate = c.UserUpdate,
                DateCreated = c.DateCreated,
                DateUpdate = c.DateUpdate
            }).ToList());
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<DtoModel.Persona.ContactoTipoDto>> GetById(int id)
        {
            var e = await _repo.GetByIdAsync(id);
            if (e == null) return NotFound();
            return Ok(new DtoModel.Persona.ContactoTipoDto
            {
                Id = e.Id,
                Codigo = e.Codigo,
                Descripcion = e.Descripcion,
                UserCreate = e.UserCreate,
                UserUpdate = e.UserUpdate,
                DateCreated = e.DateCreated,
                DateUpdate = e.DateUpdate
            });
        }

        [HttpPost]
        public async Task<ActionResult<DtoModel.Persona.ContactoTipoDto>> Create([FromBody] DtoModel.Persona.ContactoTipoDto dto)
        {
            var entity = new DbModel.demoDb.ContactoTipo
            {
                Codigo = dto.Codigo ?? string.Empty,
                Descripcion = dto.Descripcion ?? string.Empty,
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
        public async Task<ActionResult<DtoModel.Persona.ContactoTipoDto>> Update([FromBody] DtoModel.Persona.ContactoTipoDto dto)
        {
            var entity = new DbModel.demoDb.ContactoTipo
            {
                Id = dto.Id,
                Codigo = dto.Codigo ?? string.Empty,
                Descripcion = dto.Descripcion ?? string.Empty,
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
