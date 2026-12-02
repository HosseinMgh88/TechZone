using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using ProjectAPI.Models;


namespace ProjectAPI.Services;


// این سرویس مسئول ساخت JWT برای کاربران واردشده است
public class JwtService
{
    private readonly IConfiguration _configuration;
    private readonly UserManager<User> _userManager;
    public JwtService(IConfiguration configuration, UserManager<User> userManager)
    {
        _configuration = configuration;
        _userManager = userManager;
    }
    public async Task<string> GenerateToken(User user)
    {
        var key = _configuration["Jwt:Key"];

        // تبدیل Secret Key به کلید امنیتی برای امضای JWT
        var securityKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(key!)
        );

        var securityStamp = await _userManager.GetSecurityStampAsync(user);

        // اطلاعات کاربر که داخل JWT قرار می‌گیرند
        var claims = new List<Claim>
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.Name),
            new Claim(ClaimTypes.Email, user.Email!),
            new Claim("SecurityStamp", securityStamp)
        };

        var roles = await _userManager.GetRolesAsync(user);


        claims.AddRange(
    roles.Select(role => new Claim(ClaimTypes.Role, role))
);
        // مشخص کردن کلید و روش رمزنگاری برای امضای JWT
        var credentials = new SigningCredentials(
            securityKey,
            SecurityAlgorithms.HmacSha256
        );

        // ساخت خود JWT با اطلاعات کاربر، صادرکننده، زمان انقضا و امضا
        var generateJwtToken = new JwtSecurityToken(
            issuer: _configuration["Jwt:issuer"],
            audience: _configuration["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddHours(2),
            signingCredentials: credentials

        );
        return new JwtSecurityTokenHandler().WriteToken(generateJwtToken);
    }
}
