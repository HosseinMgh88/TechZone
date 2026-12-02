using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProjectAPI.Data;
using ProjectAPI.DTOs;
using ProjectAPI.Models;
[ApiController]
[Route("api/products")]
public class ProductsController : Controller
{
    private readonly AppDbContext _context;

    public ProductsController(AppDbContext context)
    {
        _context = context;
    }
    [HttpGet]
    public async Task<IActionResult> GetProducts(int? categoryId, string? search, string? sortBy)
    {
        try
        {

            IQueryable<Product> products = _context.Products;

            if (categoryId != null)
            {
                products = products.Where(p => p.CategoryId == categoryId);
            }
            if (!string.IsNullOrWhiteSpace(search))
            {
                products = products.Where(p => p.Name.ToLower().Contains(search.ToLower()) || p.Category!.Name.ToLower().Contains(search.ToLower()));
            }
            if (sortBy != null && sortBy == "price-low")
            {
                products = products.OrderBy(p => p.Price);
            }
            if (sortBy != null && sortBy == "price-high")
            {
                products = products.OrderByDescending(p => p.Price);
            }

            var result = products.Select(p => new ProductCardDto
            {
                Id = p.Id,
                ImageUrl = p.ImageUrl,
                Name = p.Name,
                CategoryName = p.Category!.Name,
                Price = p.Price,
                Stock = p.Stock,
                Rating = p.Rating
            });

            return Ok(await result.ToListAsync());
        }
        catch
        {
            return StatusCode(500, new
            {
                message = "An error occurred while retrieving products."
            });
        }

    }

    [HttpGet("productsCategory")]
    public async Task<IActionResult> ShowProductsFromCategory(int categoryId)
    {
        try
        {

            var products = await _context.Products
      .Where(p => p.CategoryId == categoryId)
      .Select(p => new ProductCardDto
      {
          Id = p.Id,
          ImageUrl = p.ImageUrl,
          Name = p.Name,
          CategoryName = p.Category!.Name,
          Price = p.Price,
          Stock = p.Stock,
          Rating = p.Rating
      })
      .ToListAsync();

            if (products.Count == 0)
            {
                return NotFound(new
                {
                    message = $"No products found for category with Id {categoryId}."
                });
            }

            return Ok(products);
        }
        catch
        {
            return StatusCode(500, new
            {
                message = "An error occurred while retrieving products"
            });
        }
    }

    [HttpGet("details/{id}")]
    public async Task<IActionResult> ViewDetailsProduct(int id)
    {
        var productExists = await _context.Products
            .Include(p => p.Category)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (productExists != null)
        {
            var result = new ProductDetailsDto
            {
                Id = productExists.Id,
                ImageUrl = productExists.ImageUrl,
                Name = productExists.Name,
                Brand = productExists.Brand,
                Description = productExists.Description,
                OldPrice = productExists.OldPrice,
                Price = productExists.Price,
                Stock = productExists.Stock,
                Rating = productExists.Rating,
                ReviewsCount = productExists.ReviewsCount,
                CategoryName = productExists.Category!.Name,
                CategoryId = productExists.CategoryId,
                IsFeatured = productExists.IsFeatured

            };

            return Ok(result);
        }

        return NotFound(new
        {
            message = $"No Product available with Id {id}"
        });


    }
    [HttpGet("related/{id}")]
    public async Task<IActionResult> GetRelatedProducts(int id)
    {
        var findProduct = await _context.Products
            .FindAsync(id);

        if (findProduct == null)
        {
            return NotFound(new
            {
                message = $"No Product available with Id {id}"
            });
        }

        var relatedProducts = await _context.Products
            .Where(p =>
                p.CategoryId == findProduct.CategoryId &&
                p.Id != id
            )
            .Select(p => new ProductCardDto
            {
                Id = p.Id,
                ImageUrl = p.ImageUrl,
                Name = p.Name,
                CategoryName = p.Category!.Name,
                Price = p.Price,
                Stock = p.Stock,
                Rating = p.Rating
            })
            .ToListAsync();

        if (relatedProducts.Count == 0)
        {
            return NotFound(new
            {
                message = "No related products found."
            });
        }

        return Ok(relatedProducts);
    }
    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<IActionResult> CreateNewProduct([FromForm] CreateProductDto dto)
    {
        string? imageUrl = null;

        if (dto.Image != null)
        {
            // یک نام و پسوند برای عکس ایجاد میکند
            var fileName = $"{Guid.NewGuid()}{Path.GetExtension(dto.Image.FileName)}";
            //مسیر واقعی پوشه‌ای که ساختیم را پیدا می‌کند:
            var uploadPath = Path.Combine(
                Directory.GetCurrentDirectory(),
                "wwwroot",
                "images",
                "products"
            );
            //   مسیر کامل فایل را می‌سازد:
            var filePath = Path.Combine(uploadPath, fileName);
            //این قسمت فایل را واقعاً ذخیره می‌کند:
            using var stream = new FileStream(filePath, FileMode.Create);
            await dto.Image.CopyToAsync(stream);

            imageUrl = $"/images/products/{fileName}"; // پس از ذخیره این مسیر رو از برای عکس درست میکنیم که در wwwrootذخیره شده
        }
        var newProduct = new Product
        {
            ImageUrl = imageUrl ?? string.Empty,
            Name = dto.Name,
            Brand = dto.Brand,
            CategoryId = dto.CategoryId,
            Description = dto.Description ?? string.Empty,
            OldPrice = dto.OldPrice,
            Price = dto.Price,
            Stock = dto.Stock,
            Rating = 0,
            ReviewsCount = 0,
            IsFeatured = dto.IsFeatured
        };
        _context.Products.Add(newProduct);
        await _context.SaveChangesAsync();
        return Ok(new
        {
            message = "Product created successfully.",
            type = "success"
        });
    }
    [Authorize(Roles = "Admin")]
    [HttpPut("edit/{id}")]
    public async Task<IActionResult> EditProducts(int id, [FromForm] UpdateProductDto dto)
    {
        var findProduct = await _context.Products.FindAsync(id);
        if (findProduct == null)
        {
            return NotFound(new
            {
                message = $"No product available with id {id}",
                type = "error"
            });
        }
        string? newImageUrl = null;
        if (dto.Image != null)
        {
            var fileName = $"{Guid.NewGuid()}{Path.GetExtension(dto.Image.FileName)}";

            var uploadPath = Path.Combine(
                Directory.GetCurrentDirectory(),
                "wwwroot",
                "images",
                "products"
            );
            var filePath = Path.Combine(uploadPath, fileName);

            using var stream = new FileStream(filePath, FileMode.Create);
            await dto.Image.CopyToAsync(stream);
            newImageUrl = $"/images/products/{fileName}";
        }
        findProduct.ImageUrl = newImageUrl ?? findProduct.ImageUrl;
        findProduct.Name = dto.Name;
        findProduct.Brand = dto.Brand;
        findProduct.CategoryId = dto.CategoryId;
        findProduct.Price = dto.Price;
        findProduct.OldPrice = dto.OldPrice;
        findProduct.Description = dto.Description!;
        findProduct.Stock = dto.Stock;
        findProduct.IsFeatured = dto.IsFeatured;
        await _context.SaveChangesAsync();
        return Ok(new
        {
            message = "Product updated successfully.",
            type = "success"
        });
    }
    [Authorize(Roles = "Admin")]
    [HttpDelete("delete/{id}")]
    public async Task<IActionResult> DeleteProduct(int id)
    {
        var findProduct = await _context.Products.FindAsync(id);
        if (findProduct == null)
        {
            return NotFound(new
            {
                message = $"No product available with id {id}",
                type = "error"
            });
        }
        _context.Products.Remove(findProduct);
        await _context.SaveChangesAsync();
        return Ok(new
        {
            message = "Product deleted successfully",
            type = "success"
        });
    }
}