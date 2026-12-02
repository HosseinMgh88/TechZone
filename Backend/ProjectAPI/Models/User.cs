using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Identity;

namespace ProjectAPI.Models;

public class User : IdentityUser<int>
{
    public string Name { get; set; } = string.Empty;
    [JsonIgnore]
    public Cart? Cart { get; set; }
    public List<Order> Orders { get; set; } = new();
    public Wishlist? Wishlist { get; set; }
}