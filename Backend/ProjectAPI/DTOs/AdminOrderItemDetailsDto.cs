namespace ProjectAPI.DTOs;

public class AdminOrderItemDetailsDto
{
    public int ProductId { get; set; }
    public string ProductImageUrl {get;set;} = string.Empty;
    public string ProductName { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public int Quantity { get; set; }
}