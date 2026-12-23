
using System.Security.Cryptography;
using Microsoft.Extensions.Caching.Memory;
using Roshambo.Api.Models;

namespace Roshambo.Api.Services;
public class GameService
{
    private readonly IMemoryCache _cache;
    private readonly object _lock = new();

    public GameService(IMemoryCache cache)
    {
        _cache = cache;
    }

    public StartRoundResponse StartRound(string[] moves)
    {
        if(moves == null || moves.Length < 3 || moves.Length % 2 == 0)
        {
            throw new ArgumentException("The number of moves must be odd and at least 3.");
        }

        if (moves.Any(string.IsNullOrWhiteSpace))
        {
            throw new ArgumentException("Move names cannot be empty.");
        }

        moves = moves.Select(move => move.Trim()).ToArray();

        if(moves.Distinct(StringComparer.OrdinalIgnoreCase).Count() != moves.Length)
        {
            throw new ArgumentException("Moves names must be unique.");
        }

        int computerIndex = RandomNumberGenerator.GetInt32(moves.Length);

        string secretKey = HmacService.GenerateKey();
        string hmac = HmacService.ComputeHmac(moves[computerIndex], secretKey);

        Guid roundId = Guid.NewGuid();

        var round = new GameRound{
            Moves = moves,
            ComputerIndex = computerIndex,
            SecretKey = secretKey};

        _cache.Set(roundId, round, TimeSpan.FromMinutes(10));

        return new StartRoundResponse(roundId, hmac, moves);
    }

    public PlayRoundResponse PlayRound(Guid roundId, int playerIndex)
    {
        lock (_lock)
        {
            if (!_cache.TryGetValue<GameRound>(roundId, out var round) || round == null){
                throw new KeyNotFoundException("Round not found or expired");}
            if(playerIndex < 0 || playerIndex >= round.Moves.Length){
                throw new ArgumentException("Invalid player move");}

            GameResult result = GameRules.GetResult(playerIndex, round.ComputerIndex, round.Moves.Length);
            _cache.Remove(roundId);

            return new PlayRoundResponse(round.Moves[playerIndex], round.Moves[round.ComputerIndex], result.ToString(),
                round.SecretKey);

        }
    }
}   