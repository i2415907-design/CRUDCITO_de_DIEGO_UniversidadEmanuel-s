using DtoModel.Universidad;
using Microsoft.AspNetCore.Mvc;
using Mvc.Bussnies.Universidad;

namespace Mvc.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CarreraController : ControllerBase
    {
        private readonly CarreraBussnies _bussnies;

        public CarreraController(CarreraBussnies bussnies)
        {
            _bussnies = bussnies;
        }

        [HttpGet]
        public async Task<ActionResult<List<CarreraDto>>> GetAll()
        {
            var list = await _bussnies.GetAll();
            return Ok(list);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<CarreraDto>> GetById(int id)
        {
            var e = await _bussnies.GetById(id);
            if (e == null) return NotFound();
            return Ok(e);
        }

        [HttpPost]
        public async Task<ActionResult<CarreraDto>> Create([FromBody] CarreraDto dto)
        {
            var res = await _bussnies.Create(dto);
            return CreatedAtAction(nameof(GetById), new { id = res.Id }, res);
        }

        [HttpPut]
        public async Task<ActionResult<CarreraDto>> Update([FromBody] CarreraDto dto)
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
