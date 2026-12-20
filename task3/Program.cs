var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/app/tamirlanmirgali_gmail_com", (long x, long y) => 
{
    return Calculate.Lcm(x, y);
});

app.Run();
