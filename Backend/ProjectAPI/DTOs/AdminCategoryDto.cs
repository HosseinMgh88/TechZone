namespace ProjectAPI.DTOs;

public class AdminCategoryDto
{
    public int Id {get;set;}
    public string Name {get;set;} = string.Empty;
    public int ProductsCount {get;set;}
}