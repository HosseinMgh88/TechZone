namespace ProjectAPI.Data;

using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using ProjectAPI.Models;
public class AppDbContext : IdentityDbContext<User, IdentityRole<int>, int> //یک کلاس پایه از ASP.NET Core Identity است که قابلیت‌های مربوط به ذخیره و مدیریت کاربران، نقش‌ها و ارتباط آن‌ها را در EF Core فراهم می‌کند.
// و تنظیمات استاندارد Identity
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Category> Categories { get; set; }
    public DbSet<Product> Products { get; set; }
    public DbSet<Cart> Carts { get; set; }
    public DbSet<CartItem> CartItems { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderItem> OrderItems { get; set; }
    public DbSet<Wishlist> Wishlists { get; set; }
    public DbSet<WishlistItem> WishlistItems { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder); // اجرا شدن تنظیمات مدل Identity که برای ساخت مدل های دیتابیس مشخص شده

        modelBuilder.Entity<Product>()
        .HasOne(p => p.Category)
        .WithMany(c => c.Products)
        .HasForeignKey(p => p.CategoryId)
        .OnDelete(DeleteBehavior.Restrict);


        modelBuilder.Entity<User>()
        .HasIndex(u => u.Email)
        .IsUnique();


        modelBuilder.Entity<Category>().HasData(
    new Category { Id = 1, Name = "Laptops" },
    new Category { Id = 2, Name = "Phones" },
    new Category { Id = 3, Name = "Audio" },
    new Category { Id = 4, Name = "Accessories" },
    new Category { Id = 5, Name = "Monitors" }
);

        modelBuilder.Entity<Cart>()
        .HasOne(c => c.User)
        .WithOne(u => u.Cart)
        .HasForeignKey<Cart>(c => c.UserId);

        modelBuilder.Entity<CartItem>()
        .HasOne(ci => ci.Cart)
        .WithMany(c => c.CartItems)
        .HasForeignKey(ci => ci.CartId);


        modelBuilder.Entity<Order>()
        .HasOne(o => o.User)
        .WithMany(u => u.Orders)
        .HasForeignKey(o => o.UserId);

        modelBuilder.Entity<OrderItem>()
        .HasOne(oi => oi.Order)
        .WithMany(o => o.OrderItems)
        .HasForeignKey(oi => oi.OrderId);

        modelBuilder.Entity<OrderItem>()
        .HasOne(oi => oi.Product)
        .WithMany()
        .HasForeignKey(oi => oi.ProductId);

        modelBuilder.Entity<Wishlist>()
        .HasOne(w => w.User)
        .WithOne(u => u.Wishlist)
        .HasForeignKey<Wishlist>(w => w.UserId);

        modelBuilder.Entity<WishlistItem>()
        .HasOne(wi => wi.Wishlist)
        .WithMany(w => w.WishlistItems)
        .HasForeignKey(wi => wi.WishlistId);


        modelBuilder.Entity<Product>().HasData(
            // Laptops
            new Product
            {
                Id = 1,
                Name = "ASUS ROG Strix G16",
                Brand = "ASUS",
                CategoryId = 1,
                Price = 1499,
                OldPrice = 1599,
                ImageUrl = "/Images/Plap1.png",
                Description = "A powerful gaming laptop designed for demanding gaming and creative workloads. It combines strong performance with a high-refresh-rate display and an advanced cooling system. The ROG Strix G16 delivers a responsive experience for both gaming and everyday productivity.",
                Rating = 4.8m,
                ReviewsCount = 124,
                Stock = 12,
                IsFeatured = true
            },

            new Product
            {
                Id = 2,
                Name = "Lenovo Legion 5",
                Brand = "Lenovo",
                CategoryId = 1,
                Price = 1299,
                OldPrice = 1399,
                ImageUrl = "/Images/Plap2.png",
                Description = "A versatile gaming laptop built for reliable performance and long gaming sessions. It features a powerful processor, dedicated graphics and an efficient cooling solution. Its balanced hardware makes it suitable for gaming, programming and creative work.",
                Rating = 4.7m,
                ReviewsCount = 98,
                Stock = 15,
                IsFeatured = true
            },

            new Product
            {
                Id = 3,
                Name = "MacBook Air M3",
                Brand = "Apple",
                CategoryId = 1,
                Price = 1099,
                OldPrice = 1199,
                ImageUrl = "/Images/Plap3.png",
                Description = "A slim and lightweight laptop powered by Apple's M3 chip. It offers fast everyday performance, excellent battery life and a premium silent design. The MacBook Air M3 is ideal for productivity, programming and creative tasks.",
                Rating = 4.9m,
                ReviewsCount = 186,
                Stock = 10,
                IsFeatured = true
            },

            new Product
            {
                Id = 4,
                Name = "Dell XPS 15",
                Brand = "Dell",
                CategoryId = 1,
                Price = 1599,
                OldPrice = 1699,
                ImageUrl = "/Images/Plap4.png",
                Description = "A premium laptop focused on performance, build quality and a refined visual experience. Its powerful hardware makes it capable of handling demanding professional applications. The XPS 15 is a strong choice for developers, creators and professionals.",
                Rating = 4.6m,
                ReviewsCount = 87,
                Stock = 8,
                IsFeatured = true
            },

            // Phoness
            new Product
            {
                Id = 5,
                Name = "iPhone 16 Pro",
                Brand = "Apple",
                CategoryId = 2,
                Price = 999,
                OldPrice = 1099,
                ImageUrl = "/Images/Pp1.jpg",
                Description = "A premium smartphone featuring Apple's latest performance and camera technologies. It combines a powerful processor with a high-quality display and advanced photography capabilities. The iPhone 16 Pro delivers a smooth and refined everyday experience.",
                Rating = 4.9m,
                ReviewsCount = 241,
                Stock = 14,
                IsFeatured = true
            },

            new Product
            {
                Id = 6,
                Name = "Samsung Galaxy S25 Ultra",
                Brand = "Samsung",
                CategoryId = 2,
                Price = 1299,
                OldPrice = 1399,
                ImageUrl = "/Images/Pp2.jpg",
                Description = "A flagship Android smartphone designed for users who want premium performance and advanced photography. It features a large high-resolution display, powerful hardware and versatile cameras. The S25 Ultra is built for productivity, entertainment and demanding mobile tasks.",
                Rating = 4.8m,
                ReviewsCount = 198,
                Stock = 11,
                IsFeatured = true
            },

            new Product
            {
                Id = 7,
                Name = "Google Pixel 9 Pro",
                Brand = "Google",
                CategoryId = 2,
                Price = 999,
                OldPrice = 1099,
                ImageUrl = "/Images/Pp3.jpg",
                Description = "A premium smartphone focused on intelligent software and advanced photography. Google's processing technology helps deliver detailed photos and a clean Android experience. The Pixel 9 Pro offers excellent performance in a compact premium design.",
                Rating = 4.7m,
                ReviewsCount = 143,
                Stock = 9,
                IsFeatured = true
            },

            new Product
            {
                Id = 8,
                Name = "OnePlus 13",
                Brand = "OnePlus",
                CategoryId = 2,
                Price = 899,
                OldPrice = 999,
                ImageUrl = "/Images/Pp4.jpg",
                Description = "A high-performance smartphone designed for speed and smooth everyday use. It combines powerful hardware with a vibrant display and fast charging technology. The OnePlus 13 is a strong option for users who value performance and responsiveness.",
                Rating = 4.6m,
                ReviewsCount = 112,
                Stock = 13,
                IsFeatured = true
            },

            // Audio
            new Product
            {
                Id = 9,
                Name = "Sony WH-1000XM6",
                Brand = "Sony",
                CategoryId = 3,
                Price = 449,
                OldPrice = 499,
                ImageUrl = "/Images/Pa1.jpg",
                Description = "Premium wireless headphones designed for immersive listening and effective noise cancellation. They provide a comfortable fit with detailed sound for music, travel and everyday use. The WH-1000XM6 combines advanced audio technology with a refined design.",
                Rating = 4.9m,
                ReviewsCount = 176,
                Stock = 18,
                IsFeatured = true
            },

            new Product
            {
                Id = 10,
                Name = "AirPods Pro 2",
                Brand = "Apple",
                CategoryId = 3,
                Price = 249,
                OldPrice = 279,
                ImageUrl = "/Images/Pa2.jpg",
                Description = "Compact wireless earbuds offering active noise cancellation and a convenient everyday listening experience. They integrate seamlessly with Apple devices and provide clear, balanced sound. AirPods Pro 2 are designed for music, calls and daily mobility.",
                Rating = 4.8m,
                ReviewsCount = 219,
                Stock = 20,
                IsFeatured = true
            },

            new Product
            {
                Id = 11,
                Name = "JBL Charge 6",
                Brand = "JBL",
                CategoryId = 3,
                Price = 179,
                OldPrice = 199,
                ImageUrl = "/Images/Pa3.jpg",
                Description = "A portable Bluetooth speaker built for powerful sound and outdoor entertainment. Its compact design makes it easy to carry while delivering strong audio performance. The Charge 6 is suitable for parties, travel and everyday listening.",
                Rating = 4.7m,
                ReviewsCount = 91,
                Stock = 16,
                IsFeatured = true
            },

            new Product
            {
                Id = 12,
                Name = "Bose QuietComfort Ultra",
                Brand = "Bose",
                CategoryId = 3,
                Price = 429,
                OldPrice = 479,
                ImageUrl = "/Images/Pa4.jpg",
                Description = "Premium headphones focused on comfort, immersive sound and advanced noise cancellation. They are designed for long listening sessions with a comfortable fit and refined audio performance. The QuietComfort Ultra is an excellent choice for travel and focused listening.",
                Rating = 4.8m,
                ReviewsCount = 134,
                Stock = 10,
                IsFeatured = true
            },

            // Accessories
            new Product
            {
                Id = 13,
                Name = "Logitech MX Master 3S",
                Brand = "Logitech",
                CategoryId = 4,
                Price = 99,
                OldPrice = 119,
                ImageUrl = "/Images/Pac1.jpg",
                Description = "A premium wireless mouse designed for productivity and comfortable long-term use. It offers precise tracking, customizable controls and a highly ergonomic shape. The MX Master 3S is especially useful for programming, design and office work.",
                Rating = 4.8m,
                ReviewsCount = 156,
                Stock = 22,
                IsFeatured = true
            },

            new Product
            {
                Id = 14,
                Name = "Keychron K8 Pro",
                Brand = "Keychron",
                CategoryId = 4,
                Price = 109,
                OldPrice = 129,
                ImageUrl = "/Images/Pac2.jpg",
                Description = "A mechanical keyboard designed for users who want a customizable and comfortable typing experience. It combines a compact layout with wireless connectivity and mechanical switches. The K8 Pro is suitable for programming, gaming and everyday productivity.",
                Rating = 4.7m,
                ReviewsCount = 103,
                Stock = 17,
                IsFeatured = true
            },

            new Product
            {
                Id = 15,
                Name = "Razer DeathAdder V3",
                Brand = "Razer",
                CategoryId = 4,
                Price = 69,
                OldPrice = 79,
                ImageUrl = "/Images/Pac3.jpg",
                Description = "A lightweight gaming mouse built for fast and precise control. Its ergonomic shape is designed for comfortable competitive gaming sessions. The DeathAdder V3 combines accurate tracking with a responsive design.",
                Rating = 4.6m,
                ReviewsCount = 82,
                Stock = 25,
                IsFeatured = true
            },

            new Product
            {
                Id = 16,
                Name = "Anker 737 Power Bank",
                Brand = "Anker",
                CategoryId = 4,
                Price = 149,
                OldPrice = 169,
                ImageUrl = "/Images/Pac4.jpg",
                Description = "A high-capacity power bank designed to provide reliable portable charging. It supports fast charging and offers enough capacity for extended travel and busy days. The Anker 737 is suitable for smartphones, tablets and compatible devices.",
                Rating = 4.8m,
                ReviewsCount = 117,
                Stock = 19,
                IsFeatured = true
            },

            // Monitors
            new Product
            {
                Id = 17,
                Name = "Samsung Odyssey G7",
                Brand = "Samsung",
                CategoryId = 5,
                Price = 649,
                OldPrice = 699,
                ImageUrl = "/Images/Pm1.jpg",
                Description = "A high-performance gaming monitor designed for immersive gameplay and smooth motion. It combines a fast refresh rate with a curved display and strong visual performance. The Odyssey G7 is ideal for competitive gaming and entertainment.",
                Rating = 4.8m,
                ReviewsCount = 128,
                Stock = 7,
                IsFeatured = true
            },

            new Product
            {
                Id = 18,
                Name = "LG UltraGear 27GS95QE",
                Brand = "LG",
                CategoryId = 5,
                Price = 799,
                OldPrice = 899,
                ImageUrl = "/Images/Pm2.jpg",
                Description = "A premium gaming monitor focused on fast response times and excellent image quality. Its advanced panel technology provides rich visuals and smooth motion during demanding games. The UltraGear 27GS95QE is designed for serious gaming setups.",
                Rating = 4.9m,
                ReviewsCount = 94,
                Stock = 6,
                IsFeatured = true
            },

            new Product
            {
                Id = 19,
                Name = "Dell UltraSharp U2723QE",
                Brand = "Dell",
                CategoryId = 5,
                Price = 579,
                OldPrice = 629,
                ImageUrl = "/Images/Pm3.jpg",
                Description = "A professional 4K monitor designed for productivity, development and creative work. It provides a sharp image with accurate colors and a clean professional design. The UltraSharp U2723QE is a strong choice for office and creative environments.",
                Rating = 4.7m,
                ReviewsCount = 76,
                Stock = 9,
                IsFeatured = true
            },

            new Product
            {
                Id = 20,
                Name = "ASUS ProArt PA279CRV",
                Brand = "ASUS",
                CategoryId = 5,
                Price = 499,
                OldPrice = 549,
                ImageUrl = "/Images/Pm4.jpg",
                Description = "A professional monitor designed for creators who need accurate and consistent colors. It provides a detailed high-resolution workspace for design, photography and video work. The ProArt PA279CRV combines professional visual quality with a clean modern design.",
                Rating = 4.8m,
                ReviewsCount = 68,
                Stock = 8,
                IsFeatured = true
            }
        );

    }
}