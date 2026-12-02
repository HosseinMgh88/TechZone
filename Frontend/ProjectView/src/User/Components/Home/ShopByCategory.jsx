import "../../../Root.css";
import "../Styles/ShopByCategory.css";
import { Link } from "react-router-dom";
function ShopByCategory() {
  const categories = [
    {
      id: 1,
      title: "Laptops",
      description: "Power for work & gaming",
      image: "/Images/Cimg1.png",
    },
    {
      id: 2,
      title: "Phones",
      description: "Smart technology for everyday life",
      image: "/Images/Cimg2.png",
    },
    {
      id: 3,
      title: "Audio",
      description: "Immersive sound experience",
      image: "/Images/Cimg3.png",
    },
    {
      id: 4,
      title: "Accessories",
      description: "Upgrade your setup",
      image: "/Images/Cimg4.png",
    },
    {
      id: 5,
      title: "Monitors",
      description: "Clearer view, better experience",
      image: "/Images/Cimg5.png",
    },
  ];
  return (
    <section className="shop-by-category">
      <div className="section-badge">
        <h3>Shop By Category</h3>
      </div>
      <div className="section-heading">
        <h2>Explore TechZone</h2>
        <p>Discover technology designed for the way you live.</p>
        <hr className="line" />
      </div>
      <div className="categories">
        {categories.map((category) => (
          <div className="category" key={category.id}>
            <img src={category.image} alt={category.title} />
            <h3>{category.title}</h3>
            <p>{category.description}</p>
            <Link to={`productsCategory/${category.id}`}>Explore →</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
export default ShopByCategory;
