using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR.Protocol;
using Microsoft.EntityFrameworkCore;
using ProjectAPI.Data;
using ProjectAPI.DTOs;
using ProjectAPI.Models;

[ApiController]
[Route("api/orders")]
public class OrdersController : Controller
{
    private readonly AppDbContext _context;

    public OrdersController(AppDbContext context)
    {
        _context = context;
    }
    [Authorize(Roles = "Admin")]
    [HttpGet("admin-orders")]
    public async Task<List<AdminOrderDto>> GetOrders(string? search, string? status)
    {
        IQueryable<Order> orders = _context.Orders.OrderByDescending(o => o.CreatedAt);

        if (!string.IsNullOrWhiteSpace(search))
        {
            var normalizedSearch = search.Trim().ToLower();

            orders = orders.Where(o =>
                o.FirstName.ToLower().Contains(normalizedSearch)
                || o.LastName.ToLower().Contains(normalizedSearch)
                || o.Email.ToLower().Contains(normalizedSearch)
            );
        }

        if (status != null)
        {
            orders = orders.Where(o => o.Status == status);
        }

        var result = orders.Select(o => new AdminOrderDto
        {
            Id = o.Id,
            CustomerName = $"{o.FirstName} {o.LastName}",
            Email = o.Email,
            TotalPrice = o.TotalPrice,
            Status = o.Status,
            CreatedAt = DateTime.SpecifyKind(o.CreatedAt, DateTimeKind.Utc)
        });

        return await result.ToListAsync();
    }
    [Authorize(Roles = "Admin")]
    [HttpGet("admin-order-details/{id}")]
    public async Task<IActionResult> GetOrderDetails(int id)
    {
        var orderExists = await _context.Orders.Include(o => o.OrderItems).ThenInclude(oi => oi.Product).FirstOrDefaultAsync(o => o.Id == id);
        if (orderExists == null)
        {
            return NotFound(new
            {
                message = $"Not found any order with id {id}",
                type = "error"
            });
        }
        var result = new AdminOrderDetailsDto
        {
            Id = orderExists.Id,
            FirstName = orderExists.FirstName,
            LastName = orderExists.LastName,
            Email = orderExists.Email,
            Phone = orderExists.Phone,
            City = orderExists.City,
            Address = orderExists.Address,
            PostalCode = orderExists.PostalCode,
            TotalPrice = orderExists.TotalPrice,
            Status = orderExists.Status,
            CreatedAt = DateTime.SpecifyKind(orderExists.CreatedAt, DateTimeKind.Utc),
            OrderItems = orderExists.OrderItems.Select(oi => new AdminOrderItemDetailsDto
            {
                ProductId = oi.Product!.Id,
                ProductImageUrl = oi.Product.ImageUrl,
                ProductName = oi.Product.Name,
                Price = oi.Price,
                Quantity = oi.Quantity

            }).ToList()
        };
        return Ok(result);
    }



    [HttpGet]
    public async Task<IActionResult> GetUserOrders()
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
            return NotFound(new
            {
                message = "User not found",
                type = "error"
            });
        }
        var order = await _context.Orders.Include(o => o.OrderItems).ThenInclude(oi => oi.Product).Where(o => o.UserId == user.Id).ToListAsync();
        if (order.Count == 0)
        {
            return NotFound(new
            {
                message = "No order available",
                type = "error"
            });
        }
        var orderList = order.Select(o => new OrderListDto
        {
            Id = o.Id,
            TotalPrice = o.TotalPrice,
            Status = o.Status,
            CreatedAt = o.CreatedAt,
            Items = o.OrderItems.Select(oi => new OrderItemDto
            {
                ProductId = oi.ProductId,
                ImageUrl = oi.Product!.ImageUrl
            }).ToList()
        }).ToList();

        return Ok(orderList);

    }

    [HttpGet("receipt/{id}")]
    public async Task<IActionResult> GetOrderReceipt(int id)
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
        var order = await _context.Orders
            .Include(o => o.OrderItems)
            .FirstOrDefaultAsync(o => o.Id == id && o.UserId == int.Parse(userId));
        if (order == null)
        {
            return NotFound();
        }

        var receipt = new OrderReceiptDto
        {
            OrderId = order.Id,
            FirstName = order.FirstName,
            LastName = order.LastName,
            Email = order.Email,
            Phone = order.Phone,
            City = order.City,
            Address = order.Address,
            PostalCode = order.PostalCode,
            CreatedAt = order.CreatedAt,
            Status = order.Status,
            TotalPrice = order.TotalPrice,
            OrderItems = order.OrderItems.Select(item => new OrderReceiptItemDto
            {
                ProductId = item.ProductId,
                ProductName = item.ProductName,
                Price = item.Price,
                Quantity = item.Quantity
            }).ToList()
        };
        return Ok(receipt);

    }


    [HttpGet("details/{id}")]
    public async Task<IActionResult> GetDetailsOrder(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var order = await _context.Orders.FirstOrDefaultAsync(o => o.Id == id && o.UserId == int.Parse(userId!));
        if (order == null)
        {
            return NotFound();
        }
        var orderItems = await _context.OrderItems.Include(oi => oi.Product).Where(oi => oi.OrderId == order.Id).ToListAsync();
        if (orderItems.Count == 0)
        {
            return NotFound();
        }
        var result = new OrderDetailsDto
        {
            Id = order.Id,
            CreatedAt = order.CreatedAt,
            Status = order.Status,
            TotalPrice = order.TotalPrice,
            FirstName = order.FirstName,
            LastName = order.LastName,
            Email = order.Email,
            Phone = order.Phone,
            City = order.City,
            Address = order.Address,
            PostalCode = order.PostalCode,
            Items = orderItems.Select(oi => new OrderItemDetailsDto
            {
                ProductId = oi.ProductId,
                ProductName = oi.ProductName,
                ImageUrl = oi.Product!.ImageUrl,
                Price = oi.Price,
                Quantity = oi.Quantity
            }).ToList()
        };
        return Ok(result);
    }
    [Authorize(Roles = "Admin")]
    [HttpPut("change-status/{id}")]
    public async Task<IActionResult> ChangeStatus(int id, string status)
    {
        var order = await _context.Orders.FindAsync(id);
        if (order == null)
        {
            return NotFound(new
            {
                message = "Order not found",
                type = "error"
            });
        }
        order.Status = status;
        await _context.SaveChangesAsync();
        return Ok(new
        {
            message = "Order status changed successfully",
            type = "success"
        });

    }


    [HttpPost]
    public async Task<IActionResult> AddOrder([FromBody] CreateOrderRequestDto dto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier); // بررسی لاگین بودن کتاربر از طریق توکنی که داره
        if (userId == null)
        {
            return Unauthorized(new
            {
                message = "User not found.",
                type = "error"
            });
        }
        var user = await _context.Users.FindAsync(int.Parse(userId)); // پیدا کردن کاربر داخل دیتابیس که از توکن دریافت شده
        if (user == null)
        {
            return NotFound(new
            {
                message = "Authentication required",
                type = "error"
            });
        }
        var userCart = await _context.Carts.FirstOrDefaultAsync(c => c.UserId == user.Id);// پیدا کردن سبد کاربر برای دسترسی به ایتم های داخل اون برای ساختن اوردر
        if (userCart == null)
        {
            return NotFound();
        }
        var cartItems = await _context.CartItems.Where(ci => ci.CartId == userCart.Id).ToListAsync();
        if (cartItems.Count == 0)
        {
            return NotFound(new
            {
                message = "No any cart item available",
                type = "error"
            });
        }
        var products = await _context.Products
            .Where(p => cartItems.Select(ci => ci.ProductId).Contains(p.Id)) // پیدا کردن محصولات از دیتابیس که داخل سبد خرید کاربر قرار دارند 
            .ToListAsync();

        //یک حلقه برای بررسی اینکه ایا تمامی ایتم های سبد خرید  بدون مشکل هستن و مقدار quantity از stock بیشتر نباشد
        foreach (var cartItem in cartItems)
        {
            var product = products.FirstOrDefault(p => p.Id == cartItem.ProductId);
            if (product == null)
            {
                return NotFound();
            }
            if (cartItem.Quantity > product.Stock)
            {
                return BadRequest();
            }
        }
        // بعد از رد شدن شروط اوردر ساخته میشود با اطلعاتی که کاربر فرستاده و  در dto قرار داره
        var newOrder = new Order
        {
            UserId = user.Id,
            FirstName = dto.FirstName,
            LastName = dto.LastName,
            Email = dto.Email,
            Phone = dto.Phone,
            City = dto.City,
            Address = dto.Address,
            PostalCode = dto.PostalCode,
            Status = "Pending",
        };

        // به ازای هر کارت ایتم یک اوردر ایتم جدید میسازیم 
        foreach (var cartItem in cartItems)
        {
            // بررسی میکنم که ایا اون محصولی که تو سبد خریده تو دیتابیس وجود داره ممکن هست stock اون به 0 رسیده باشه و دیگه وجود نداشته باشه
            var product = products.FirstOrDefault(p => p.Id == cartItem.ProductId);
            var newOrderItem = new OrderItem
            {
                ProductId = product!.Id,
                ProductName = product.Name,
                Price = product.Price,
                Quantity = cartItem.Quantity
            };
            // چون این اوردر ایتم یک فرزند برای اوردر هست به اون اضافه میکنیمش
            newOrder.OrderItems.Add(newOrderItem);
        }
        //جمع تمامی قیمت ها
        newOrder.TotalPrice = newOrder.OrderItems
    .Sum(item => item.Price * item.Quantity);

        _context.Orders.Add(newOrder); // در نهایت اوردر جدید رو میسازیم و اوردر ایتم ها هم در اون قرار داره

        await _context.SaveChangesAsync();
        return Ok(new
        {
            message = "Order created successfully.",
            type = "success",
            orderId = newOrder.Id,
            totalPrice = newOrder.TotalPrice,
            status = newOrder.Status
        });
    }
}