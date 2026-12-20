public static class Calculate
{
    public static long Gcd(long x, long y)
    {

        while(y != 0)
        {
            long temp = y;
            y = x % y;
            x = temp;
        }
        return x;
    }

    public static string Lcm(long x, long y)
    {
        if(x < 1 || y < 1)
            return "NaN";

        return (x / Gcd(x, y) * y).ToString();
    }
}