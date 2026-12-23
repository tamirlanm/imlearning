namespace Roshambo.Api.Models;
public record PlayRoundResponse(
    string PlayerMove,
    string ComputerMove,
    string Result,
    string Key
);