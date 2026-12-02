
using System.Net.Http.Headers;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProjectAPI.Data;
using ProjectAPI.DTOs;

[ApiController]
[Route("api/admin/dashboard")]
[Authorize(Roles = "Admin")]
public class AdminDashboardController : Controller
{
    private readonly AppDbContext _context;

    public AdminDashboardController(AppDbContext context)
    {
        _context = context;
    }
    [HttpGet]
    public async Task<AdminDashboardStatDto> GetDashboardStats()
    {
        var totalProducts = await _context.Products.CountAsync();
        var totalOrders = await _context.Orders.CountAsync();
        var totalUsers = await _context.Users.CountAsync();

        var totalRevenue = await _context.Orders.Select(o => o.TotalPrice).SumAsync();

        var result = new AdminDashboardStatDto
        {
            TotalProducts = totalProducts,
            TotalOrders = totalOrders,
            TotalUsers = totalUsers,
            TotalRevenue = totalRevenue
        };
        return result;
    }
    [HttpGet("revenue-overview")]
    public async Task<List<AdminDashboardRevenueDto>> RevenueOverView()
    {
        var currentYear = DateTime.UtcNow.Year;

        var orders = await _context.Orders
            .Where(o => o.CreatedAt.Year == currentYear)
            .ToListAsync();

        var groupOrdersByMonth = orders.GroupBy(o => o.CreatedAt.Month);

        var monthlyRevenue = groupOrdersByMonth.Select(group => new
        {
            MonthNumber = group.Key,
            Month = new DateTime(currentYear, group.Key, 1).ToString("MMMM"),
            Revenue = group.Sum(o => o.TotalPrice)
        });

        var revenueOverview = Enumerable.Range(1, 12) // ساخت 12 عدد برای ماه های سال
            .Select(month => new AdminDashboardRevenueDto
            {
                Month = new DateTime(currentYear, month, 1).ToString("MMMM"),
                Year = currentYear,
                // برسی کن اگر month وجود داشت بیارس اگر نه null برگردون 
                //?? یعنی اگر Revenue ای وجود نداشت کقدارش رو 0 بده
                Revenue = monthlyRevenue
                    .FirstOrDefault(x => x.MonthNumber == month)?.Revenue ?? 0// ماهی هست که این شماره رو داته باشه اگر بود درامد رو بیار اکر نه که مقدار رو 0 بده 
            })
            .ToList();

        return revenueOverview;
    }
    [HttpGet("recent-orders")]
    public async Task<List<RecentOrdersDto>> RecentOrders()
    {
        var orders = await _context.Orders.OrderByDescending(o => o.CreatedAt).Take(5).ToListAsync();

        var result = orders.Select(o => new RecentOrdersDto
        {
            OrderId = o.Id,
            CustomerName = $"{o.FirstName} {o.LastName}",
            TotalPrice = o.TotalPrice,
            Status = o.Status,
            CreatedAt = DateTime.SpecifyKind(o.CreatedAt, DateTimeKind.Utc),
        }).ToList();
        return result;
    }
}