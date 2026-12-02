namespace ProjectAPI.DTOs;

public class AdminUserDetailsDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public int OrdersCount { get; set; }
    public List<AdminUserOrderDto>? Orders { get; set; }
}