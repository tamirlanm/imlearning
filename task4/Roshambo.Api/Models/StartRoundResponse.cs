
namespace Roshambo.Api.Models;
public record StartRoundResponse(
    Guid RoundId,
    string Hmac,
    string[] Moves
);