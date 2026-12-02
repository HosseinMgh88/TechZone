

using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProjectAPI.Data;
using ProjectAPI.DTOs;
using ProjectAPI.Models;

[ApiController]
[Route("api/wishlistItems")]
public class WishlistItemsController : Controller
{
    private readonly AppDbContext _context;

    public WishlistItemsController(AppDbContext context)
    {
        _context = context;
    }


    [HttpGet]
    public async Task<IActionResult> GetWishlist()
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

        var wishlist = await _context.Wishlists
        .Include(w => w.WishlistItems)
        .ThenInclude(wi => wi.Product)
        .ThenInclude(p => p.Category)
        .FirstOrDefaultAsync(w => w.UserId == int.Parse(userId));

        if (wishlist == null)
        {
            return NotFound(new
            {
                message = "Wishlist not found.",
                type = "error"
            });
        }

        var result = wishlist.WishlistItems.Select(wi => new WishlistItemDto
        {
            ProductId = wi.ProductId,
            ImageUrl = wi.Product.ImageUrl,
            Name = wi.Product.Name,
            CategoryName = wi.Product.Category.Name,
            Price = wi.Product.Price,
            Stock = wi.Product.Stock,
            Rating = wi.Product.Rating
        });

        return Ok(result);

    }

    [HttpDelete("delete/{id}")]
    public async Task<IActionResult> DeleteItemFromWishlist(int id)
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
        var wishlist = await _context.Wishlists.FirstOrDefaultAsync(w => w.UserId == int.Parse(userId));
        if (wishlist == null)
        {
            return NotFound();
        }
        var wishlistItem = await _context.WishlistItems.FirstOrDefaultAsync(wi => wi.WishlistId == wishlist.Id && wi.ProductId == id);
        if (wishlistItem == null )
        {
            return NotFound();
        }
        _context.WishlistItems.Remove(wishlistItem);
        await _context.SaveChangesAsync();
        return Ok(new
        {
            message = "Product deleted from wishlist",
            type = "success"
        });
    }

    [HttpPost]
    public async Task<IActionResult> AddToWishlist(int productId)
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
        var productExists = await _context.Products.FindAsync(productId);
        if (productExists == null)
        {
            return NotFound();
        }
        var user = await _context.Users.FindAsync(int.Parse(userId));
        if (user == null)
        {
            return NotFound();
        }

        var userWishlist = await _context.Wishlists.FirstOrDefaultAsync(w => w.UserId == user.Id);
        if (userWishlist == null)
        {
            var newWishlist = new Wishlist
            {
                UserId = user.Id
            };
            _context.Wishlists.Add(newWishlist);
            await _context.SaveChangesAsync();



            var newWishlistItem = new WishlistItem
            {
                WishlistId = newWishlist.Id,
                ProductId = productId
            };
            _context.WishlistItems.Add(newWishlistItem);
            await _context.SaveChangesAsync();
            return Ok(new
            {
                message = "Product added to wishlist",
                type = "success"
            });
        }

        var productInWishlist = await _context.WishlistItems.FirstOrDefaultAsync(wi => wi.ProductId == productId && wi.WishlistId == userWishlist.Id);

        if (productInWishlist != null)
        {
            return BadRequest(new
            {
                message = "This product is already in your wishlist!",
                type = "error"
            });
        }


        var newWishlistItem2 = new WishlistItem
        {
            WishlistId = userWishlist.Id,
            ProductId = productId
        };
        _context.WishlistItems.Add(newWishlistItem2);
        await _context.SaveChangesAsync();
        return Ok(new
        {
            message = "Product added to wishlist",
            type = "success"
        });

    }
}