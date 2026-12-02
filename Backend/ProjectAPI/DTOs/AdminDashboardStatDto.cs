namespace ProjectAPI.DTOs; 

public class AdminDashboardStatDto
{
    public int TotalProducts {get;set;}
    public int TotalOrders {get;set;}
    public int TotalUsers {get;set;}
    public decimal TotalRevenue {get;set;}
}