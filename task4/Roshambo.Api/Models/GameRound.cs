
namespace Roshambo.Api.Models;
public class GameRound
{
    public required string[] Moves {get; init;}
    public required int ComputerIndex {get; init;}
    public required string SecretKey {get; init;}
}