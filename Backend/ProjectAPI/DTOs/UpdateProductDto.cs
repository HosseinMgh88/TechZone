namespace ProjectAPI.DTOs;

public class UpdateProductDto
{
    public string Name { get; set; } = string.Empty;
    public string Brand { get; set; } = string.Empty;
    public int CategoryId { get; set; }
    public decimal Price { get; set; }
    public decimal? OldPrice { get; set; }
    public string? Description { get; set; }
    public int Stock { get; set; }
    public bool IsFeatured { get; set; }
    public IFormFile? Image { get; set; }
}