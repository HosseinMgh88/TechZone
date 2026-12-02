using Microsoft.EntityFrameworkCore;
using ProjectAPI.Data;
using ProjectAPI.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using Microsoft.AspNetCore.Identity;
using ProjectAPI.Models;
using Resend;
using System.Security.Claims;
var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddOpenApi();
builder.Services.AddControllers();

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")
    )
);

builder.Services.AddIdentity<User, IdentityRole<int>>()
    .AddEntityFrameworkStores<AppDbContext>()
    .AddDefaultTokenProviders();

builder.Services.Configure<IdentityOptions>(options =>
{
    options.SignIn.RequireConfirmedEmail = true;
});

builder.Services.AddCors(options =>
    options.AddPolicy("ReactPolicy", policy =>
        policy
            .AllowAnyHeader()
            .AllowAnyMethod()
            .WithOrigins("http://localhost:5173")
            .AllowCredentials()
    )
);


// ثبت JwtService برای استفاده در Controllerها
builder.Services.AddScoped<EmailService>();
builder.Services.AddScoped<JwtService>();
builder.Services.AddResend(options =>
{
    options.ApiToken = builder.Configuration["Resend:ApiKey"]!;
});
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme =
        JwtBearerDefaults.AuthenticationScheme;

    options.DefaultChallengeScheme =
        JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        // بررسی امضا
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(
                builder.Configuration["Jwt:Key"]!
            )
        ),

        // بررسی صادر کننده
        ValidateIssuer = true,
        ValidIssuer = builder.Configuration["Jwt:Issuer"],

        // بررسی گروه دریافت کننده
        ValidateAudience = true,
        ValidAudience = builder.Configuration["Jwt:Audience"],

        // بررسی تاریخ انقضا
        ValidateLifetime = true
    };

    // گرفتن JWT از HttpOnly Cookie
    options.Events = new JwtBearerEvents
    {
        // گرفتن JWT از HttpOnly Cookie
        OnMessageReceived = context =>
        {
            var token = context.Request.Cookies["techzone_token"];

            context.Token = token;

            return Task.CompletedTask;

        },

        // بررسی اعتبار SecurityStamp توکن
        OnTokenValidated = async context =>
        {
            // اطلاعات درخواست فعلی و راه دسترسی به سرویس‌های موردنیاز
            var userManager = context.HttpContext.RequestServices
                .GetRequiredService<UserManager<User>>(); // دریافت UserManager از سرویس‌های DI برای بررسی اطلاعات فعلی کاربر

            var userId = context.Principal?  // Principal → هویت و Claim های استخراج‌شده از توکن رو نگه می‌داره.
                .FindFirstValue(ClaimTypes.NameIdentifier);

            var tokenStamp = context.Principal?
                .FindFirst("SecurityStamp")?.Value;

            if (string.IsNullOrEmpty(userId) ||
                string.IsNullOrEmpty(tokenStamp))
            {
                context.Fail("Invalid token.");
                return;
            }

            var user = await userManager.FindByIdAsync(userId);

            if (user == null)
            {
                context.Fail("User not found.");
                return;
            }

            var currentStamp =
                await userManager.GetSecurityStampAsync(user);

            if (tokenStamp != currentStamp)
            {
                context.Fail("Token has been revoked.");
            }
        }
    };
});

var app = builder.Build();

app.UseCors("ReactPolicy");

app.UseStaticFiles();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

using (var scope = app.Services.CreateScope())
{
    var roleManager = scope.ServiceProvider
        .GetRequiredService<RoleManager<IdentityRole<int>>>();

    if (!await roleManager.RoleExistsAsync("Admin"))
    {
        await roleManager.CreateAsync(
            new IdentityRole<int>
            {
                Name = "Admin"
            }
        );
    }

    if (!await roleManager.RoleExistsAsync("User"))
    {
        await roleManager.CreateAsync(
            new IdentityRole<int>
            {
                Name = "User"
            }
        );
    }
}

app.Run();