using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ProjectAPI.Migrations
{
    /// <inheritdoc />
    public partial class SeedProducts : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Categories",
                columns: new[] { "Id", "Name" },
                values: new object[,]
                {
                    { 1, "Laptops" },
                    { 2, "Phones" },
                    { 3, "Audio" },
                    { 4, "Accessories" },
                    { 5, "Monitors" }
                });

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "Brand", "CategoryId", "Description", "ImageUrl", "IsFeatured", "Name", "OldPrice", "Price", "Rating", "ReviewsCount", "Stock" },
                values: new object[,]
                {
                    { 1, "ASUS", 1, "A powerful gaming laptop designed for demanding gaming and creative workloads. It combines strong performance with a high-refresh-rate display and an advanced cooling system. The ROG Strix G16 delivers a responsive experience for both gaming and everyday productivity.", "/images/products/Plap1.png", true, "ASUS ROG Strix G16", 1599m, 1499m, 4.8m, 124, 12 },
                    { 2, "Lenovo", 1, "A versatile gaming laptop built for reliable performance and long gaming sessions. It features a powerful processor, dedicated graphics and an efficient cooling solution. Its balanced hardware makes it suitable for gaming, programming and creative work.", "/images/products/Plap2.png", true, "Lenovo Legion 5", 1399m, 1299m, 4.7m, 98, 15 },
                    { 3, "Apple", 1, "A slim and lightweight laptop powered by Apple's M3 chip. It offers fast everyday performance, excellent battery life and a premium silent design. The MacBook Air M3 is ideal for productivity, programming and creative tasks.", "/images/products/Plap3.png", true, "MacBook Air M3", 1199m, 1099m, 4.9m, 186, 10 },
                    { 4, "Dell", 1, "A premium laptop focused on performance, build quality and a refined visual experience. Its powerful hardware makes it capable of handling demanding professional applications. The XPS 15 is a strong choice for developers, creators and professionals.", "/images/products/Plap4.png", false, "Dell XPS 15", 1699m, 1599m, 4.6m, 87, 8 },
                    { 5, "Apple", 2, "A premium smartphone featuring Apple's latest performance and camera technologies. It combines a powerful processor with a high-quality display and advanced photography capabilities. The iPhone 16 Pro delivers a smooth and refined everyday experience.", "/images/products/Pp1.jpg", true, "iPhone 16 Pro", 1099m, 999m, 4.9m, 241, 14 },
                    { 6, "Samsung", 2, "A flagship Android smartphone designed for users who want premium performance and advanced photography. It features a large high-resolution display, powerful hardware and versatile cameras. The S25 Ultra is built for productivity, entertainment and demanding mobile tasks.", "/images/products/Pp2.jpg", true, "Samsung Galaxy S25 Ultra", 1399m, 1299m, 4.8m, 198, 11 },
                    { 7, "Google", 2, "A premium smartphone focused on intelligent software and advanced photography. Google's processing technology helps deliver detailed photos and a clean Android experience. The Pixel 9 Pro offers excellent performance in a compact premium design.", "/images/products/Pp3.jpg", false, "Google Pixel 9 Pro", 1099m, 999m, 4.7m, 143, 9 },
                    { 8, "OnePlus", 2, "A high-performance smartphone designed for speed and smooth everyday use. It combines powerful hardware with a vibrant display and fast charging technology. The OnePlus 13 is a strong option for users who value performance and responsiveness.", "/images/products/Pp4.jpg", false, "OnePlus 13", 999m, 899m, 4.6m, 112, 13 },
                    { 9, "Sony", 3, "Premium wireless headphones designed for immersive listening and effective noise cancellation. They provide a comfortable fit with detailed sound for music, travel and everyday use. The WH-1000XM6 combines advanced audio technology with a refined design.", "/images/products/Pa1.jpg", true, "Sony WH-1000XM6", 499m, 449m, 4.9m, 176, 18 },
                    { 10, "Apple", 3, "Compact wireless earbuds offering active noise cancellation and a convenient everyday listening experience. They integrate seamlessly with Apple devices and provide clear, balanced sound. AirPods Pro 2 are designed for music, calls and daily mobility.", "/images/products/Pa2.jpg", true, "AirPods Pro 2", 279m, 249m, 4.8m, 219, 20 },
                    { 11, "JBL", 3, "A portable Bluetooth speaker built for powerful sound and outdoor entertainment. Its compact design makes it easy to carry while delivering strong audio performance. The Charge 6 is suitable for parties, travel and everyday listening.", "/images/products/Pa3.jpg", false, "JBL Charge 6", 199m, 179m, 4.7m, 91, 16 },
                    { 12, "Bose", 3, "Premium headphones focused on comfort, immersive sound and advanced noise cancellation. They are designed for long listening sessions with a comfortable fit and refined audio performance. The QuietComfort Ultra is an excellent choice for travel and focused listening.", "/images/products/Pa4.jpg", false, "Bose QuietComfort Ultra", 479m, 429m, 4.8m, 134, 10 },
                    { 13, "Logitech", 4, "A premium wireless mouse designed for productivity and comfortable long-term use. It offers precise tracking, customizable controls and a highly ergonomic shape. The MX Master 3S is especially useful for programming, design and office work.", "/images/products/Pac1.jpg", true, "Logitech MX Master 3S", 119m, 99m, 4.8m, 156, 22 },
                    { 14, "Keychron", 4, "A mechanical keyboard designed for users who want a customizable and comfortable typing experience. It combines a compact layout with wireless connectivity and mechanical switches. The K8 Pro is suitable for programming, gaming and everyday productivity.", "/images/products/Pac2.jpg", false, "Keychron K8 Pro", 129m, 109m, 4.7m, 103, 17 },
                    { 15, "Razer", 4, "A lightweight gaming mouse built for fast and precise control. Its ergonomic shape is designed for comfortable competitive gaming sessions. The DeathAdder V3 combines accurate tracking with a responsive design.", "/images/products/Pac3.jpg", false, "Razer DeathAdder V3", 79m, 69m, 4.6m, 82, 25 },
                    { 16, "Anker", 4, "A high-capacity power bank designed to provide reliable portable charging. It supports fast charging and offers enough capacity for extended travel and busy days. The Anker 737 is suitable for smartphones, tablets and compatible devices.", "/images/products/Pac4.jpg", false, "Anker 737 Power Bank", 169m, 149m, 4.8m, 117, 19 },
                    { 17, "Samsung", 5, "A high-performance gaming monitor designed for immersive gameplay and smooth motion. It combines a fast refresh rate with a curved display and strong visual performance. The Odyssey G7 is ideal for competitive gaming and entertainment.", "/images/products/Pm1.jpg", true, "Samsung Odyssey G7", 699m, 649m, 4.8m, 128, 7 },
                    { 18, "LG", 5, "A premium gaming monitor focused on fast response times and excellent image quality. Its advanced panel technology provides rich visuals and smooth motion during demanding games. The UltraGear 27GS95QE is designed for serious gaming setups.", "/images/products/Pm2.jpg", true, "LG UltraGear 27GS95QE", 899m, 799m, 4.9m, 94, 6 },
                    { 19, "Dell", 5, "A professional 4K monitor designed for productivity, development and creative work. It provides a sharp image with accurate colors and a clean professional design. The UltraSharp U2723QE is a strong choice for office and creative environments.", "/images/products/Pm3.jpg", false, "Dell UltraSharp U2723QE", 629m, 579m, 4.7m, 76, 9 },
                    { 20, "ASUS", 5, "A professional monitor designed for creators who need accurate and consistent colors. It provides a detailed high-resolution workspace for design, photography and video work. The ProArt PA279CRV combines professional visual quality with a clean modern design.", "/images/products/Pm4.jpg", false, "ASUS ProArt PA279CRV", 549m, 499m, 4.8m, 68, 8 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 12);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 13);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 14);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 15);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 16);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 17);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 18);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 19);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 20);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 5);
        }
    }
}
