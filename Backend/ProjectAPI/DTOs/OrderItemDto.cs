namespace ProjectAPI.DTOs;

public class OrderItemDto
{
    public int ProductId { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    // هر فیلد دیگه‌ای که از آیتم نیاز داری رو اینجا اضافه کن
}
