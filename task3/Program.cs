var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/app/tamirlanmirgali_gmail_com", (string? x, string? y) => 
{
    if(!long.TryParse(x, out long a) || !long.TryParse(y, out long b))
    {
        return "NaN";
    }
    return Calculate.Lcm(a, b);
});

app.Run();
