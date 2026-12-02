using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration.UserSecrets;
using ProjectAPI.Data;
using ProjectAPI.DTOs;
using ProjectAPI.Models;



[ApiController]
[Route("api/cartItems")]
public class CartItemsController : Controller
{
    private readonly AppDbContext _context;
    public CartItemsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]

    public async Task<IActionResult> GetProductsInCart()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (userId == null)
        {
            return Unauthorized(new
            {
                message = "Authentication required.",
                type = "error"
            });
        }

        var cart = await _context.Carts
        .Include(c => c.CartItems)
        .ThenInclude(ci => ci.Product)
        .FirstOrDefaultAsync(c => c.UserId == int.Parse(userId!));

        if (cart == null)
        {
            return NotFound(new
            {
                message = "Cart not found.",
                type = "error"
            });
        }

        var result = cart.CartItems!.Select(ci => new CartItemDto
        {
            ProductId = ci.ProductId,
            Name = ci.Product!.Name,
            ImageUrl = ci.Product.ImageUrl,
            Price = ci.Product.Price,
            Quantity = ci.Quantity
        });
        return Ok(result);

    }

    [HttpPost]
    public async Task<IActionResult> AddToCart([FromBody] AddToCartDto dto)
    {
        try
        {
            // گرفتن UserId از JWT
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            // بررسی وجود UserId قبل از تبدیل آن به int
            if (userId == null)
            {
                return Unauthorized(new
                {
                    message = "Authentication required.",
                    type = "error"
                });
            }

            // پیدا کردن کاربر در دیتابیس
            var user = await _context.Users.FindAsync(int.Parse(userId));

            if (user == null)
            {
                return Unauthorized(new
                {
                    message = "Authentication required.",
                    type = "error"
                });
            }

            // بررسی وجود محصول قبل از اضافه کردن آن به سبد خرید
            var product = await _context.Products.FindAsync(dto.ProductId);

            if (product == null)
            {
                return NotFound(new
                {
                    message = "Product not found.",
                    type = "error"
                });
            }

            // پیدا کردن Cart کاربر
            var cartExists = await _context.Carts
                .FirstOrDefaultAsync(c => c.UserId == user.Id);

            if (cartExists != null)
            {
                // بررسی اینکه محصول قبلاً داخل Cart هست یا نه
                var cartItem = await _context.CartItems
                    .FirstOrDefaultAsync(ci =>
                        ci.ProductId == dto.ProductId &&
                        ci.CartId == cartExists.Id);

                if (cartItem != null)
                {
                    // افزایش تعداد محصول موجود در Cart
                    cartItem.Quantity++;

                    // ذخیره تغییر Quantity در دیتابیس
                    await _context.SaveChangesAsync();

                    return Ok(new
                    {
                        message = "Product quantity increased in cart.",
                        type = "success"
                    });
                }

                // اضافه کردن محصول جدید به Cart موجود
                var newCartItem = new CartItem
                {
                    CartId = cartExists.Id,
                    ProductId = dto.ProductId,
                    Quantity = 1
                };

                _context.CartItems.Add(newCartItem);
                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Product added to cart.",
                    type = "success"
                });
            }

            // ساخت Cart برای کاربری که هنوز Cart ندارد
            var newCart = new Cart
            {
                UserId = user.Id
            };

            _context.Carts.Add(newCart);
            await _context.SaveChangesAsync();

            // اضافه کردن اولین محصول به Cart جدید
            var newCartItemForNewCart = new CartItem
            {
                CartId = newCart.Id,
                ProductId = dto.ProductId,
                Quantity = 1
            };

            _context.CartItems.Add(newCartItemForNewCart);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Product added to cart.",
                type = "success"
            });
        }
        catch
        {
            return StatusCode(500, new
            {
                message = "An error occurred while adding the product to car",
                type = "error"

            });
        }
    }
    [HttpPut("increaseQuantity/{id}")]
    public async Task<IActionResult> IncreaseQuantity(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (userId == null)
        {
            return Unauthorized(new
            {
                message = "Authentication required.",
                type = "error"
            });
        }

        var userCart = await _context.Carts.FirstOrDefaultAsync(c => c.UserId == int.Parse(userId!));

        if (userCart == null)
        {
            return NotFound(new
            {
                message = "Cart not found.",
                type = "error"
            });
        }

        var cartItem = await _context.CartItems.FirstOrDefaultAsync(ci => ci.CartId == userCart.Id && ci.ProductId == id);
        if (cartItem == null)
        {
            return NotFound();
        }
        var product = await _context.Products.FindAsync(id);

        if (product == null)
        {
            return NotFound();
        }

        if (cartItem.Quantity + 1 > product.Stock)
        {
            return BadRequest(new
            {
                message = "The quantity cannot exceed the available stock."
            });
        }
        cartItem.Quantity++;
        await _context.SaveChangesAsync();
        return Ok(new
        {
            message = "Quantity increased.",
            type = "success"
        });
    }

    [HttpPut("decreaseQuantity/{id}")]
    public async Task<IActionResult> DecreaseQuantity(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (userId == null)
        {
            return Unauthorized(new
            {
                message = "Authentication required.",
                type = "error"
            });
        }

        var userCart = await _context.Carts.FirstOrDefaultAsync(c => c.UserId == int.Parse(userId!));

        if (userCart == null)
        {
            return NotFound(new
            {
                message = "Cart not found.",
                type = "error"
            });
        }

        var cartItem = await _context.CartItems.FirstOrDefaultAsync(ci => ci.CartId == userCart.Id && ci.ProductId == id);
        if (cartItem == null)
        {
            return NotFound();
        }
        if (cartItem.Quantity == 1)
        {
            _context.CartItems.Remove(cartItem);
            await _context.SaveChangesAsync();
            return Ok(new
            {
                message = "Product deleted from cart",
                type = "success"
            });
        }
        cartItem.Quantity--;
        await _context.SaveChangesAsync();
        return Ok(new
        {
            message = "Quantity decreased.",
            type = "success"
        });
    }
    [HttpDelete("delete/{id}")]
    public async Task<IActionResult> DeleteProductFromCart(int id)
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
        var userCart = await _context.Carts.FirstOrDefaultAsync(c => c.UserId == int.Parse(userId));

        if (userCart == null)
        {
            return NotFound(new
            {
                message = "Cart not found.",
                type = "error"
            });
        }
        var cartItem = await _context.CartItems.FirstOrDefaultAsync(ci => ci.CartId == userCart.Id && ci.ProductId == id);

        if (cartItem == null)
        {
            return NotFound();
        }

        _context.CartItems.Remove(cartItem);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Product deleted from cart",
            type = "success"
        });
    }


}