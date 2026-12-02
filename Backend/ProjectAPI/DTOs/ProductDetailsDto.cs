namespace ProjectAPI.DTOs;


public class ProductDetailsDto
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Brand { get; set; }
    public string ImageUrl { get; set; }
    public string Description { get; set; }
    public decimal Price { get; set; }
    public decimal? OldPrice { get; set; }
    public int Stock { get; set; }
    public decimal Rating { get; set; }
    public int ReviewsCount { get; set; }
    public string CategoryName { get; set; }
    public int CategoryId { get; set; }
    public bool IsFeatured {get;set;}
}