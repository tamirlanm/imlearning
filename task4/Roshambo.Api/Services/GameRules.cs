using Roshambo.Api.Models;

namespace Roshambo.Api.Services;
public static class GameRules
{
    public static GameResult GetResult(int playerIndex, int computerIndex, int moves)
    {
        if(playerIndex == computerIndex)
        {
            return GameResult.Draw;
        }

        int half = moves / 2;
        int currentIndex = playerIndex;

        for(int i = 0; i < half; i++)
        {
            currentIndex--;

            if(currentIndex < 0)
            {
                currentIndex = moves - 1;
            }

            if(currentIndex == computerIndex)
            {
                return GameResult.Win;
            }
        }
        return GameResult.Lose;
    }
}