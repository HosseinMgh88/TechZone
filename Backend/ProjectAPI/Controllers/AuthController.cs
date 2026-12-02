using Microsoft.AspNetCore.Mvc;
using ProjectAPI.Data;
using ProjectAPI.Models;
using ProjectAPI.Services;
using ProjectAPI.DTOs;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using System.Text;
namespace ProjectAPI.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : Controller
{
    private readonly AppDbContext _context;
    private readonly JwtService _jwtService;
    private readonly UserManager<User> _userManager;
    private readonly SignInManager<User> _signInManager;
    private readonly ILogger<AuthController> _logger;
    private readonly EmailService _emailService;
    public AuthController(AppDbContext context, JwtService jwtService, UserManager<User> userManager, SignInManager<User> signInManager, EmailService emailService, ILogger<AuthController> logger)
    {
        _context = context;
        _jwtService = jwtService;
        _userManager = userManager;
        _signInManager = signInManager;
        _emailService = emailService;
        _logger = logger;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(UserRegisterDto dto)
    {
        var existingUser = await _userManager.FindByEmailAsync(dto.Email);

        if (existingUser != null)
        {
            return BadRequest(new
            {
                message = "An account with this email already exists.",
                type = "error"
            });
        }

        var user = new User
        {
            Name = dto.Name,
            Email = dto.Email,
            UserName = dto.Email
        };

        var result = await _userManager.CreateAsync(user, dto.Password);

        if (!result.Succeeded)
        {
            return BadRequest(new
            {
                message = "Failed to create account.",
                type = "error",
                errors = result.Errors.Select(e => e.Description)
            });
        }
        var roleResult = await _userManager.AddToRoleAsync(user, "User");
        if (!roleResult.Succeeded)
        {
            return StatusCode(500, new
            {
                message = "Failed to assign user role.",
                type = "error"
            });
        }

        var emailToken = await _userManager.GenerateEmailConfirmationTokenAsync(user);

        var encodedToken = WebEncoders.Base64UrlEncode(
            Encoding.UTF8.GetBytes(emailToken)
        );

        var confirmationLink =
            $"http://localhost:5173/confirm-email?userId={user.Id}&token={encodedToken}";

        var htmlContent = $"""
    <h2>Welcome to TechZone!</h2>
    <p>Please confirm your email address by clicking the link below:</p>
    <a href="{confirmationLink}">Confirm Email</a>
    """;

        try
        {
            await _emailService.SendEmailAsync(
                user.Email!,
                "Confirm your TechZone account",
                htmlContent
            );
        }
        catch (Exception ex)
        {
            _logger.LogError(
                ex,
                "Failed to send confirmation email for user {UserId}",
                user.Id
            );

            return StatusCode(500, new
            {
                message = "Your account was created, but we couldn't send the confirmation email. Please try again later or contact support.",
                type = "error"
            });
        }

        return Ok(new
        {
            message = "Account created. Please check your email to confirm your account.",
            type = "success"
        });



    }


    [HttpGet("confirm-email")]
    public async Task<IActionResult> ConfirmEmail(
        [FromQuery] int userId,
        [FromQuery] string token)
    {
        var user = await _userManager.FindByIdAsync(userId.ToString());

        if (user == null)
        {
            return BadRequest(new
            {
                message = "Invalid confirmation link.",
                type = "error"
            });
        }

        string decodedToken;

        try
        {
            decodedToken = Encoding.UTF8.GetString(
                WebEncoders.Base64UrlDecode(token)
            );
        }
        catch (FormatException)
        {
            return BadRequest(new
            {
                message = "Invalid confirmation link.",
                type = "error"
            });
        }

        var result = await _userManager.ConfirmEmailAsync(user, decodedToken);

        if (!result.Succeeded)
        {
            return BadRequest(new
            {
                message = "Email confirmation failed. The link may be invalid or expired.",
                type = "error"
            });
        }

        var jwtToken = await _jwtService.GenerateToken(user);

        Response.Cookies.Append("techzone_token", jwtToken, new CookieOptions
        {
            HttpOnly = true,
            Secure = false,
            SameSite = SameSiteMode.Lax,
            Expires = DateTimeOffset.UtcNow.AddHours(2)
        });

        return Ok(new
        {
            message = "Email confirmed successfully. You are now logged in.",
            type = "success"
        });
    }


   
[HttpPost("resend-confirmation")]
public async Task<IActionResult> ResendConfirmationEmail(
    [FromBody] ResendConfirmationDto dto)
{
    if (string.IsNullOrWhiteSpace(dto.Email))
    {
        return BadRequest(new
        {
            message = "Email is required.",
            type = "error"
        });
    }

    var user = await _userManager.FindByEmailAsync(dto.Email.Trim());

    _logger.LogInformation(
        "Resend confirmation lookup: UserFound={UserFound}",
        user != null);

    // پاسخ عمومی برای جلوگیری از افشای وجود حساب
    if (user == null)
    {
        return Ok(new
        {
            message = "If the account exists and needs confirmation, an email will be sent.",
            type = "success"
        });
    }

    var isEmailConfirmed =
        await _userManager.IsEmailConfirmedAsync(user);

    _logger.LogInformation(
        "Resend confirmation: EmailConfirmed={EmailConfirmed}",
        isEmailConfirmed);

    if (isEmailConfirmed)
    {
        return Ok(new
        {
            message = "If the account exists and needs confirmation, an email will be sent.",
            type = "success"
        });
    }

    try
    {
        var emailToken =
            await _userManager.GenerateEmailConfirmationTokenAsync(user);

        var encodedToken = WebEncoders.Base64UrlEncode(
            Encoding.UTF8.GetBytes(emailToken));

        var confirmationLink =
            $"http://localhost:5173/confirm-email?userId={user.Id}&token={encodedToken}";

        var htmlContent = $"""
            <h2>Confirm your TechZone account</h2>
            <p>Click the link below to confirm your email address.</p>
            <a href="{confirmationLink}">Confirm Email</a>
            """;

        _logger.LogInformation(
            "Attempting to send confirmation email for user {UserId}",
            user.Id);

        await _emailService.SendEmailAsync(
            user.Email!,
            "Confirm your TechZone account",
            htmlContent);

        _logger.LogInformation(
            "EmailService completed for user {UserId}",
            user.Id);

        return Ok(new
        {
            message = "Confirmation email request completed.",
            type = "success"
        });
    }
    catch (Exception ex)
    {
        _logger.LogError(
            ex,
            "Failed to resend confirmation email for user {UserId}",
            user.Id);

        return StatusCode(500, new
        {
            message = "We couldn't send the confirmation email. Please try again later.",
            type = "error"
        });
    }
}

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] UserLoginDto dto)
    {
        var user = await _userManager.FindByEmailAsync(dto.Email);

        if (user == null)
        {
            return Unauthorized(new
            {
                message = "Invalid email or password",
                type = "error"
            });
        }

        // Check email confirmation before login
        var isEmailConfirmed = await _userManager.IsEmailConfirmedAsync(user);

        if (!isEmailConfirmed)
        {
            return Unauthorized(new
            {
                message = "Please confirm your email before logging in.",
                type = "error"
            });
        }

        var result = await _signInManager.PasswordSignInAsync(
            user.UserName!,
            dto.Password,
            isPersistent: false,
            lockoutOnFailure: false
        );

        if (!result.Succeeded)
        {
            return Unauthorized(new
            {
                message = "Invalid email or password",
                type = "error"
            });
        }

        var token = await _jwtService.GenerateToken(user);

        Response.Cookies.Append("techzone_token", token, new CookieOptions
        {
            HttpOnly = true,
            Secure = false,
            SameSite = SameSiteMode.Lax,
            Expires = DateTimeOffset.UtcNow.AddHours(2)
        });

        return Ok(new
        {
            message = "Login successful.",
            type = "success",
            token = token,
            user = new
            {
                id = user.Id,
                name = user.Name,
                email = user.Email
            }
        });
    }

    // این Endpoint فقط برای کاربران احراز هویت‌شده قابل دسترسیت
    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> GetMe()
    {
        // گرفتن UserId از Claim ذخیره‌شده داخل JWT
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var user = await _context.Users.FindAsync(int.Parse(userId!));
        if (user == null)
        {
            return NotFound(new
            {
                message = "User not found",
                type = "error"
            });
        }
        var roles = await _userManager.GetRolesAsync(user);

        return Ok(new
        {
            id = user.Id,
            name = user.Name,
            email = user.Email,
            roles = roles
        });
    }

    [HttpPost("logout")]
    public IActionResult Logout()
    {
        Response.Cookies.Delete("techzone_token");

        return Ok(new
        {
            message = "Logout successful"
        });
    }
}