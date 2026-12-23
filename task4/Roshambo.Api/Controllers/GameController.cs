using Microsoft.AspNetCore.Mvc;
using Roshambo.Api.Models;
using Roshambo.Api.Services;
namespace Roshambo.Api.Controllers;

[ApiController]
[Route("api/game")]
public class GameController : ControllerBase
{
    private readonly GameService _gameService;
    public GameController(GameService gameService)
    {
        _gameService = gameService;
    }

    [HttpPost("start")]
    public ActionResult<StartRoundResponse> Start([FromBody] StartRoundRequest request)
    {
        try
        {
            var response = _gameService.StartRound(request.Moves);
            return Ok(response);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpPost("play")]
    public ActionResult<PlayRoundResponse> Play([FromBody] PlayRoundRequest request)
    {
        try
        {
            var response = _gameService.PlayRound(
                request.RoundId,
                request.PlayerIndex
            );
            return Ok(response);
        }
        catch (KeyNotFoundException ex)
        {
            return NotFound(new { message = ex.Message });
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }
}