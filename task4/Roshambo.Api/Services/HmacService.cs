using System.Security.Cryptography;
using System.Text;

namespace Roshambo.Api.Services;

public static class HmacService
{
    public static string GenerateKey()
    {
        byte[] key = RandomNumberGenerator.GetBytes(32);
        return Convert.ToHexStringLower(key);
    }

    public static string ComputeHmac(string message, string key)
    {
        byte[] keyBytes = Convert.FromHexString(key);
        byte[] messagebytes = Encoding.UTF8.GetBytes(message);

        using var hmac = new HMACSHA256(keyBytes);

        byte[] hash = hmac.ComputeHash(messagebytes);

        return Convert.ToHexStringLower(hash);
    }   
}