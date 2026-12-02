namespace ProjectAPI.DTOs;

public class WishlistItemDto
{
    public int ProductId { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string CategoryName { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public int Stock { get; set; }
    public decimal Rating { get; set; }
}