
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProjectAPI.Data;
using ProjectAPI.DTOs;
using ProjectAPI.Models;

[ApiController]
[Route("api/categories")]
[Authorize(Roles = "Admin")]
public class CategoriesController : Controller
{
    private readonly AppDbContext _context;

    public CategoriesController(AppDbContext context)
    {
        _context = context;
    }
    [HttpGet]
    public async Task<List<AdminCategoryDto>> GetCategories()
    {
        var categories = await _context.Categories.Select(c => new AdminCategoryDto
        {
            Id = c.Id,
            Name = c.Name,
            ProductsCount = c.Products.Count()
        }).ToListAsync();
        return categories;
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteCategory(int id)
    {
        var category = await _context.Categories.Include(c => c.Products).FirstOrDefaultAsync(c => c.Id == id);
        if (category == null)
        {
            return NotFound(new
            {
                message = "Category not found!",
                type = "error"
            });
        }
        if (category.Products.Count > 0)
        {
            return BadRequest(new
            {
                message = "This category still has products!",
                type = "error"
            });
        }
        _context.Categories.Remove(category);
        await _context.SaveChangesAsync();
        return Ok(new
        {
            message = "Category deleted successfully",
            type = "success"
        });
    }
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateCategory(
    int id,
    [FromBody] CategoryRequestDto request)
    {
        if (string.IsNullOrWhiteSpace(request.Name))
        {
            return BadRequest(new
            {
                message = "Category name is required!",
                type = "error"
            });
        }

        var category = await _context.Categories
            .FirstOrDefaultAsync(c => c.Id == id);

        if (category == null)
        {
            return NotFound(new
            {
                message = "Category not found!",
                type = "error"
            });
        }

        var name = request.Name.Trim();

        var exists = await _context.Categories
            .AnyAsync(c =>
                c.Id != id &&
                c.Name.ToLower() == name.ToLower());

        if (exists)
        {
            return BadRequest(new
            {
                message = "This category already exists!",
                type = "error"
            });
        }

        category.Name = name;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Category updated successfully!",
            type = "success",
            id = category.Id,
            name = category.Name
        });
    }
    [HttpPost]
    public async Task<IActionResult> CreateCategory(
        [FromBody] CategoryRequestDto request)
    {
        if (string.IsNullOrWhiteSpace(request.Name))
        {
            return BadRequest(new
            {
                message = "Category name is required!",
                type = "error"
            });
        }

        var name = request.Name.Trim();

        var exists = await _context.Categories
            .AnyAsync(c => c.Name.ToLower() == name.ToLower());

        if (exists)
        {
            return BadRequest(new
            {
                message = "This category already exists!",
                type = "error"
            });
        }

        var category = new Category
        {
            Name = name
        };

        _context.Categories.Add(category);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Category created successfully!",
            type = "success",
            id = category.Id,
            name = category.Name
        });
    }

}