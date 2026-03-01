using DtoModel.Universidad;
using Microsoft.AspNetCore.Mvc;
using Mvc.Bussnies.Universidad;

namespace Mvc.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CursoController : ControllerBase
    {
        private readonly CursoBussnies _bussnies;

        public CursoController(CursoBussnies bussnies)
        {
            _bussnies = bussnies;
        }

        [HttpGet("by-carrera/{idCarrera}")]
        public async Task<ActionResult<List<CursoDto>>> GetByCarrera(int idCarrera)
        {
            var list = await _bussnies.GetByCarrera(idCarrera);
            return Ok(list);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<CursoDto>> GetById(int id)
        {
            var e = await _bussnies.GetById(id);
            if (e == null) return NotFound();
            return Ok(e);
        }

        [HttpPost]
        public async Task<ActionResult<CursoDto>> Create([FromBody] CursoDto dto)
        {
            var res = await _bussnies.Create(dto);
            return CreatedAtAction(nameof(GetById), new { id = res.Id }, res);
        }

        [HttpPut]
        public async Task<ActionResult<CursoDto>> Update([FromBody] CursoDto dto)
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
