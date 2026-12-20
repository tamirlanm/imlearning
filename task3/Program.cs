using System.Numerics;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/app/tamirlanmirgali_gmail_com", (string? x, string? y) => 
{
    if(!BigInteger.TryParse(x, out BigInteger a) || !BigInteger.TryParse(y, out BigInteger b))
    {
        return "NaN";
    }
    return Calculate.Lcm(a, b);
});

app.Run();
