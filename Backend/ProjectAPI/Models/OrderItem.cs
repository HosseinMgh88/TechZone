using System.Text.Json.Serialization;

namespace ProjectAPI.Models;

public class OrderItem
{
    public int Id { get; set; }
    public int OrderId { get; set; }
    public int ProductId { get; set; }
    public string ProductName { get; set; } = string.Empty;
    public decimal Price { get; set; }
    [JsonIgnore]
    public Order? Order { get; set; }
    public Product? Product { get; set; }
    public int Quantity { get; set; }
}