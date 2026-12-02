
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProjectAPI.Data;
using ProjectAPI.DTOs;
using ProjectAPI.Models;

[ApiController]
[Route("api/users")]
public class UsersController : Controller
{
    private readonly AppDbContext _context;
    private readonly UserManager<User> _userManager;

    public UsersController(
        AppDbContext context,
        UserManager<User> userManager)
    {
        _context = context;
        _userManager = userManager;
    }

    [Authorize(Roles = "Admin")]
    [HttpGet("admin-users")]
    public async Task<ActionResult> GetUsers(
      [FromQuery] string? search)
    {
        IQueryable<User> users = _context.Users;

        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim().ToLower();

            users = users.Where(u =>
                u.Name.ToLower().Contains(term) ||
                (u.Email != null && u.Email.ToLower().Contains(term))
            );
        }

        var userList = await users
            .Include(u => u.Orders)
            .ToListAsync();

        var result = new List<AdminUserDto>();

        foreach (var user in userList)
        {
            var roles = await _userManager.GetRolesAsync(user);

            result.Add(new AdminUserDto
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                Roles = roles.ToList(),
                OrdersCount = user.Orders.Count()
            });
        }

        return Ok(result);
    }

    [HttpPost("admin-user-role/{id}")]
    public async Task<IActionResult> ChangeUserRole(int id, [FromBody] UpdateUserRoleDto role)
    {
        var user = await _userManager.FindByIdAsync(id.ToString());

        if (user == null)
        {
            return NotFound(new
            {
                message = "User not found",
                type = "error"
            });
        }

        var validRoles = new[] { "User", "Admin" };

        if (!validRoles.Contains(role.Role))
        {
            return BadRequest(new
            {
                message = "Invalid role",
                type = "error"
            });
        }

        var currentRoles = await _userManager.GetRolesAsync(user);

        if (currentRoles.Contains(role.Role))
        {
            return BadRequest(new
            {
                message = "User already has this role",
                type = "error"
            });
        }

        if (currentRoles.Any())
        {
            var removeResult = await _userManager.RemoveFromRolesAsync(user, currentRoles);

            if (!removeResult.Succeeded)
            {
                return BadRequest(new
                {
                    message = "Failed to remove current role",
                    type = "error"
                });
            }
        }

        var addResult =
            await _userManager.AddToRoleAsync(user, role.Role);

        if (!addResult.Succeeded)
        {
            return BadRequest(new
            {
                message = "Failed to assign role",
                type = "error"
            });
        }
        var stampResult = await _userManager.UpdateSecurityStampAsync(user);

        if (!stampResult.Succeeded)
{
    return BadRequest(new
    {
        message = "Failed to revoke user's tokens",
        type = "error"
    });
}

        return Ok(new
        {
            message = $"User role changed to {role.Role}",
            type = "success"
        });
    }

    [HttpGet("edit/profile")]
    public async Task<IActionResult> GetUserData()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (userId == null)
        {
            return Unauthorized(new
            {
                message = "Authentication required",
                type = "error"
            });
        }
        var user = await _context.Users.FindAsync(int.Parse(userId));
        if (user == null)
        {
            return NotFound();
        }
        var result = new UserDataToEditDto
        {
            Name = user.Name,
            Email = user.Email!
        };
        return Ok(result);
    }
    [Authorize(Roles = "Admin")]
    [HttpGet("admin-user-details/{id}")]
    public async Task<IActionResult> GetUserDetails(int id)
    {
        var user = await _context.Users
            .Include(u => u.Orders)
            .FirstOrDefaultAsync(u => u.Id == id);

        if (user == null)
        {
            return NotFound(new
            {
                message = $"User with id {id} not found",
                type = "error"
            });
        }

        var result = new AdminUserDetailsDto
        {
            Id = user.Id,
            Name = user.Name,
            Email = user.Email!,
            OrdersCount = user.Orders.Count,
            Orders = user.Orders.Select(o => new AdminUserOrderDto
            {
                Id = o.Id,
                TotalPrice = o.TotalPrice,
                Status = o.Status,
                CreatedAt = DateTime.SpecifyKind(
                    o.CreatedAt,
                    DateTimeKind.Utc
                )
            }).ToList()
        };

        return Ok(result);
    }

    [HttpPut("edit/profile/newData")]
    public async Task<IActionResult> EditProfile([FromBody] UpdateUserProfileDto dto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (userId == null)
        {
            return Unauthorized(new
            {
                message = "Authentication required",
                type = "error"
            });
        }
        var user = await _context.Users.FindAsync(int.Parse(userId));
        if (user == null)
        {
            return NotFound();
        }

        user.Name = dto.Name;
        user.Email = dto.Email;
        await _context.SaveChangesAsync();
        return Ok(new
        {
            message = "Profile update successfull",
            type = "success"
        });

    }

}