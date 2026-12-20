using System.Numerics;

public static class Calculate
{
    public static BigInteger Gcd(BigInteger x, BigInteger y)
    {

        while(y != 0)
        {
            BigInteger temp = y;
            y = x % y;
            x = temp;
        }
        return x;
    }

    public static string Lcm(BigInteger x, BigInteger y)
    {
        if(x < 1 || y < 1)
            return "NaN";

        return (x / Gcd(x, y) * y).ToString();
    }
}