using DtoModel.Universidad;
using Microsoft.AspNetCore.Mvc;
using Mvc.Bussnies.Universidad;

namespace Mvc.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EstudianteController : ControllerBase
    {
        private readonly EstudianteBussnies _bussnies;

        public EstudianteController(EstudianteBussnies bussnies)
        {
            _bussnies = bussnies;
        }

        [HttpGet("by-persona/{idPersona}")]
        public async Task<ActionResult<List<EstudianteDto>>> GetByPersona(int idPersona)
        {
            var list = await _bussnies.GetByPersona(idPersona);
            return Ok(list);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<EstudianteDto>> GetById(int id)
        {
            var e = await _bussnies.GetById(id);
            if (e == null) return NotFound();
            return Ok(e);
        }

        [HttpPost]
        public async Task<ActionResult<EstudianteDto>> Create([FromBody] EstudianteDto dto)
        {
            var res = await _bussnies.Create(dto);
            return CreatedAtAction(nameof(GetById), new { id = res.Id }, res);
        }

        [HttpPut]
        public async Task<ActionResult<EstudianteDto>> Update([FromBody] EstudianteDto dto)
        {
            var res = await _bussnies.Update(dto);
            return Ok(res);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _bussnies.Delete(id);
            return NoContent();
        }
    }
}
