namespace ProjectAPI.DTOs;

public class AdminOrderDto
{
    public int Id {get;set;}
    public string CustomerName {get;set;} = string.Empty;
    public string Email {get;set;} = string.Empty;
    public decimal TotalPrice {get;set;}
    public string  Status {get;set;} = string.Empty;
    public DateTime CreatedAt {get;set;}
}