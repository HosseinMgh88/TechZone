using ProjectAPI.Models;

namespace ProjectAPI.DTOs;

public class ProductCardDto
{
    public int Id {get;set;}
    public string ImageUrl { get; set; }
    public string Name { get; set; }
    public string CategoryName { get; set; }
    public decimal Price { get; set; }
    public int Stock { get; set; }
    public decimal Rating { get; set; }

}